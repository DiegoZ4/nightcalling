import { describe, expect, it } from 'vitest';
import { ATTACK_DURATION_MS, ENEMY_ATTACK_INTERVAL_MS, PUNCH_DAMAGE, RUN_ATTACK_DAMAGE } from '../config';
import { applyDamage } from './energy';
import { landHit, startAttack, tickAttack } from './attack';
import { attackKindFor, canFirePower, EMPTY_BUFFER, isDoubleTap, readButtons, speedFor } from './input';
import { jumpLift, stepJump } from './jump';
import { tickEnemyAttack } from './enemy';
import { clamp, isInRange, moveToward } from './movement';

describe('applyDamage', () => {
  it('resta la energía sin bajar de 0', () => {
    expect(applyDamage(100, 10)).toBe(90);
    expect(applyDamage(5, 10)).toBe(0);
  });
});

describe('ataques', () => {
  it('no inicia un golpe nuevo mientras hay uno activo', () => {
    const current = startAttack(null, 'punch');
    expect(startAttack(current, 'kick')).toBe(current);
  });

  it('sin entrada no hay golpe', () => {
    expect(startAttack(null, null)).toBeNull();
  });

  it('un golpe dura ATTACK_DURATION_MS y luego termina', () => {
    const attack = startAttack(null, 'punch');
    if (!attack) throw new Error('sin golpe');
    const almost = tickAttack(attack, ATTACK_DURATION_MS - 1);
    expect(almost).not.toBeNull();
    expect(tickAttack(attack, ATTACK_DURATION_MS)).toBeNull();
  });

  it('el puñetazo y la patada hacen 10 de daño cada uno', () => {
    const punch = startAttack(null, 'punch');
    const kick = startAttack(null, 'kick');
    if (!punch || !kick) throw new Error('sin golpe');
    expect(landHit(punch, true, 30).damage).toBe(10);
    expect(landHit(kick, true, 30).damage).toBe(10);
  });

  it('el ataque de carrera hace más daño que la piña', () => {
    const run = startAttack(null, 'runAttack');
    if (!run) throw new Error('sin golpe');
    expect(landHit(run, true, 30).damage).toBe(RUN_ATTACK_DAMAGE);
    expect(RUN_ATTACK_DAMAGE).toBeGreaterThan(PUNCH_DAMAGE);
  });

  it('el especial, el salto y el poder solo tienen hitbox', () => {
    for (const kind of ['special', 'jumpAttack', 'power'] as const) {
      const attack = startAttack(null, kind);
      if (!attack) throw new Error('sin golpe');
      expect(landHit(attack, true, 30).damage).toBe(0);
    }
  });

  it('un golpe conecta una sola vez', () => {
    const attack = startAttack(null, 'punch');
    if (!attack) throw new Error('sin golpe');
    const first = landHit(attack, true, 30);
    const second = landHit(first.attack, true, 20);
    expect(first.damage).toBe(10);
    expect(second.damage).toBe(0);
  });

  it('un golpe fuera de rango no hace daño y sigue disponible', () => {
    const attack = startAttack(null, 'punch');
    if (!attack) throw new Error('sin golpe');
    const miss = landHit(attack, false, 30);
    expect(miss.damage).toBe(0);
    expect(miss.attack.landed).toBe(false);
  });

  it('un golpe no hace daño a un objetivo sin energía', () => {
    const attack = startAttack(null, 'punch');
    if (!attack) throw new Error('sin golpe');
    expect(landHit(attack, true, 0).damage).toBe(0);
  });
});

describe('doble toque', () => {
  it('dos toques dentro de la ventana cuentan como doble toque', () => {
    expect(isDoubleTap(1000, 1200, 250)).toBe(true);
    expect(isDoubleTap(1000, 1250, 250)).toBe(true);
  });

  it('un toque fuera de la ventana no cuenta', () => {
    expect(isDoubleTap(1000, 1251, 250)).toBe(false);
  });

  it('sin toque previo no hay doble toque', () => {
    expect(isDoubleTap(null, 1000, 250)).toBe(false);
  });
});

describe('A + B', () => {
  it('A y B en el mismo momento ejecutan el especial', () => {
    const result = readButtons(EMPTY_BUFFER, ['punch', 'kick'], 500, 60, false);
    expect(result.start).toBe('special');
  });

  it('A y B dentro de la ventana ejecutan el especial', () => {
    const first = readButtons(EMPTY_BUFFER, ['punch'], 500, 60, false);
    expect(first.start).toBeNull();
    const second = readButtons(first.buffer, ['kick'], 530, 60, false);
    expect(second.start).toBe('special');
  });

  it('A y B fuera de la ventana no son especial', () => {
    const first = readButtons(EMPTY_BUFFER, ['punch'], 500, 60, false);
    const second = readButtons(first.buffer, ['kick'], 561, 60, false);
    expect(second.start).not.toBe('special');
  });

  it('una sola pulsación inicia el golpe normal al cerrar la ventana', () => {
    const first = readButtons(EMPTY_BUFFER, ['kick'], 500, 60, false);
    expect(first.start).toBeNull();
    const later = readButtons(first.buffer, [], 560, 60, false);
    expect(later.start).toBe('kick');
  });

  it('A + B durante un ataque activo no cancela ni inicia nada', () => {
    const result = readButtons(EMPTY_BUFFER, ['punch', 'kick'], 500, 60, true);
    expect(result.start).toBeNull();
  });

  it('el tipo de ataque depende de correr o saltar', () => {
    expect(attackKindFor('punch', { running: false, airborne: false })).toBe('punch');
    expect(attackKindFor('kick', { running: true, airborne: false })).toBe('runAttack');
    expect(attackKindFor('punch', { running: false, airborne: true })).toBe('jumpAttack');
    expect(attackKindFor('special', { running: true, airborne: true })).toBe('special');
    expect(attackKindFor(null, { running: true, airborne: true })).toBeNull();
  });
});

describe('velocidad al correr', () => {
  it('solo se corre en la dirección de carrera', () => {
    expect(speedFor(1, 1, 280, 160)).toBe(280);
    expect(speedFor(1, -1, 280, 160)).toBe(160);
    expect(speedFor(0, 1, 280, 160)).toBe(160);
  });
});

describe('poder', () => {
  it('Espacio solo dispara con la barra llena', () => {
    expect(canFirePower(99, 100)).toBe(false);
    expect(canFirePower(100, 100)).toBe(true);
  });
});

describe('salto', () => {
  it('pulsar C en el suelo inicia el salto', () => {
    expect(stepJump(null, true, 16, 500)).toBe(0);
    expect(stepJump(null, false, 16, 500)).toBeNull();
  });

  it('el salto termina al cumplir JUMP_DURATION_MS', () => {
    expect(stepJump(480, false, 16, 500)).toBe(496);
    expect(stepJump(490, false, 16, 500)).toBeNull();
  });

  it('la altura sube y baja, con el pico a la mitad', () => {
    expect(jumpLift(null, 500, 60)).toBe(0);
    expect(jumpLift(0, 500, 60)).toBeCloseTo(0);
    expect(jumpLift(250, 500, 60)).toBeCloseTo(60);
  });
});

describe('ataque del enemigo', () => {
  it('ataca cuando se cumple el intervalo dentro de rango', () => {
    let elapsed = 0;
    let attacks = 0;
    for (let t = 0; t < ENEMY_ATTACK_INTERVAL_MS; t += 100) {
      const tick = tickEnemyAttack(elapsed, 100, true, ENEMY_ATTACK_INTERVAL_MS);
      elapsed = tick.elapsedMs;
      if (tick.attacks) attacks += 1;
    }
    expect(attacks).toBe(1);
  });

  it('no avanza el temporizador fuera de rango', () => {
    const tick = tickEnemyAttack(500, 1000, false, ENEMY_ATTACK_INTERVAL_MS);
    expect(tick.elapsedMs).toBe(500);
    expect(tick.attacks).toBe(false);
  });
});

describe('movimiento', () => {
  it('moveToward no pasa del objetivo', () => {
    expect(moveToward(0, 10, 4)).toBe(4);
    expect(moveToward(8, 10, 4)).toBe(10);
    expect(moveToward(10, 0, 4)).toBe(6);
  });

  it('clamp limita al rango', () => {
    expect(clamp(-5, 0, 10)).toBe(0);
    expect(clamp(15, 0, 10)).toBe(10);
    expect(clamp(5, 0, 10)).toBe(5);
  });

  it('isInRange usa la caja de alcance', () => {
    expect(isInRange(0, 0, 40, 16)).toBe(true);
    expect(isInRange(0, 0, 41, 0)).toBe(false);
    expect(isInRange(0, 0, 0, 17)).toBe(false);
  });
});
