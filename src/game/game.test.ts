import { describe, expect, it } from 'vitest';
import { ATTACK_DURATION_MS, ENEMY_ATTACK_INTERVAL_MS } from '../config';
import { applyDamage } from './energy';
import { landHit, startAttack, tickAttack } from './attack';
import { tickEnemyAttack } from './enemy';
import { clamp, isInRange, moveToward } from './movement';

describe('applyDamage', () => {
  it('resta la energía sin bajar de 0', () => {
    expect(applyDamage(100, 10)).toBe(90);
    expect(applyDamage(5, 10)).toBe(0);
  });
});

describe('ataques', () => {
  it('pulsar J y K a la vez inicia un solo golpe', () => {
    const attack = startAttack(null, ['punch', 'kick']);
    expect(attack?.kind).toBe('punch');
  });

  it('no inicia un golpe nuevo mientras hay uno activo', () => {
    const current = startAttack(null, ['punch']);
    expect(startAttack(current, ['kick'])).toBe(current);
  });

  it('sin entrada no hay golpe', () => {
    expect(startAttack(null, [])).toBeNull();
  });

  it('un golpe dura ATTACK_DURATION_MS y luego termina', () => {
    const attack = startAttack(null, ['punch']);
    if (!attack) throw new Error('sin golpe');
    const almost = tickAttack(attack, ATTACK_DURATION_MS - 1);
    expect(almost).not.toBeNull();
    expect(tickAttack(attack, ATTACK_DURATION_MS)).toBeNull();
  });

  it('el puñetazo y la patada hacen 10 de daño cada uno', () => {
    const punch = startAttack(null, ['punch']);
    const kick = startAttack(null, ['kick']);
    if (!punch || !kick) throw new Error('sin golpe');
    expect(landHit(punch, true, 30).damage).toBe(10);
    expect(landHit(kick, true, 30).damage).toBe(10);
  });

  it('un golpe conecta una sola vez', () => {
    const attack = startAttack(null, ['punch']);
    if (!attack) throw new Error('sin golpe');
    const first = landHit(attack, true, 30);
    const second = landHit(first.attack, true, 20);
    expect(first.damage).toBe(10);
    expect(second.damage).toBe(0);
  });

  it('un golpe fuera de rango no hace daño y sigue disponible', () => {
    const attack = startAttack(null, ['punch']);
    if (!attack) throw new Error('sin golpe');
    const miss = landHit(attack, false, 30);
    expect(miss.damage).toBe(0);
    expect(miss.attack.landed).toBe(false);
  });

  it('un golpe no hace daño a un objetivo sin energía', () => {
    const attack = startAttack(null, ['punch']);
    if (!attack) throw new Error('sin golpe');
    expect(landHit(attack, true, 0).damage).toBe(0);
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
