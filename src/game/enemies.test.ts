import { describe, expect, it } from 'vitest';
import {
  BAT_BOB_AMPLITUDE_PX,
  BAT_BOB_PERIOD_MS,
  DAGA_SPEED,
  ENEMY_LIFE_PICKUP_HEAL,
  FANTASMA_SPEED,
  FIGHTER_WIDTH,
  HURT_DURATION_MS,
  MURCIELAGO_SPEED,
  PLANTA_ATTACK_INTERVAL_MS,
  PLANTA_ATTACK_RANGE_X,
  PLANTA_ATTACK_RANGE_Y,
  PLAYER_MAX_ENERGY,
  ZOMBI_BREAKFREE_HITS,
  ZOMBI_BREAKFREE_WINDOW_MS,
  ZOMBI_DRAIN_PER_SECOND,
  ZOMBI_SPEED,
} from '../config';
import { tickEnemyAttack } from './enemy';
import {
  batBobY,
  batCross,
  batTouchesPlayer,
  chaseStep,
  daggerFall,
  daggerHitsPlayer,
  dropsLife,
  healFromLifePickup,
  NO_BREAK_FREE,
  plantInRange,
  registerBreakFreeHit,
  tickHurt,
  zombieDrain,
} from './enemies';

describe('fantasma y zombi: persecución en 2D', () => {
  it('el fantasma avanza en diagonal a FANTASMA_SPEED sin pasarse del objetivo', () => {
    const next = chaseStep({ x: 0, y: 0 }, { x: 300, y: 400 }, FANTASMA_SPEED, 1000);
    expect(Math.hypot(next.x, next.y)).toBeCloseTo(FANTASMA_SPEED);
    expect(chaseStep({ x: 0, y: 0 }, { x: 3, y: 4 }, FANTASMA_SPEED, 1000)).toEqual({ x: 3, y: 4 });
  });

  it('el zombi persigue a ZOMBI_SPEED', () => {
    const next = chaseStep({ x: 0, y: 0 }, { x: 1000, y: 0 }, ZOMBI_SPEED, 1000);
    expect(next.x).toBeCloseTo(ZOMBI_SPEED);
  });
});

describe('daga voladora', () => {
  it('cae por el eje Y a DAGA_SPEED', () => {
    expect(daggerFall(100, DAGA_SPEED, 1000)).toBe(100 + DAGA_SPEED);
  });

  it('golpea al jugador en su misma franja si no salta', () => {
    expect(daggerHitsPlayer({ x: 200, y: 300 }, { x: 200, y: 300 }, false)).toBe(true);
    expect(daggerHitsPlayer({ x: 200, y: 300 }, { x: 200, y: 300 }, true)).toBe(false);
  });

  it('no golpea al jugador si está fuera de su X o de su Y', () => {
    expect(daggerHitsPlayer({ x: 200 + FIGHTER_WIDTH, y: 300 }, { x: 200, y: 300 }, false)).toBe(false);
    expect(daggerHitsPlayer({ x: 200, y: 400 }, { x: 200, y: 300 }, false)).toBe(false);
  });
});

describe('murciélago', () => {
  it('cruza en horizontal a MURCIELAGO_SPEED en la dirección indicada', () => {
    expect(batCross(0, 1, MURCIELAGO_SPEED, 1000)).toBe(MURCIELAGO_SPEED);
    expect(batCross(0, -1, MURCIELAGO_SPEED, 1000)).toBe(-MURCIELAGO_SPEED);
  });

  it('hace daño solo por contacto', () => {
    expect(batTouchesPlayer({ x: 100, y: 300 }, { x: 100, y: 300 })).toBe(true);
    expect(batTouchesPlayer({ x: 500, y: 300 }, { x: 100, y: 300 })).toBe(false);
  });
});

describe('zombi: drenaje y liberación', () => {
  it('drena ZOMBI_DRAIN_PER_SECOND por segundo', () => {
    expect(zombieDrain(1000)).toBe(ZOMBI_DRAIN_PER_SECOND);
    expect(zombieDrain(500)).toBe(ZOMBI_DRAIN_PER_SECOND / 2);
  });

  it('se libera con ZOMBI_BREAKFREE_HITS golpes seguidos dentro de la ventana', () => {
    let state = NO_BREAK_FREE;
    let released = false;
    for (let i = 0; i < ZOMBI_BREAKFREE_HITS; i += 1) {
      const result = registerBreakFreeHit(state, i * 100);
      state = result.state;
      released = result.released;
    }
    expect(released).toBe(true);
  });

  it('el contador se reinicia si pasa la ventana entre golpes', () => {
    let state = NO_BREAK_FREE;
    state = registerBreakFreeHit(state, 0).state;
    state = registerBreakFreeHit(state, 100).state;
    const late = registerBreakFreeHit(state, 100 + ZOMBI_BREAKFREE_WINDOW_MS + 1);
    expect(late.state.hits).toBe(1);
    expect(late.released).toBe(false);
  });
});

describe('planta carnívora', () => {
  it('ataca solo dentro de PLANTA_ATTACK_RANGE_X y PLANTA_ATTACK_RANGE_Y', () => {
    expect(plantInRange({ x: 300, y: 300 }, { x: 300 + PLANTA_ATTACK_RANGE_X, y: 300 })).toBe(true);
    expect(plantInRange({ x: 300, y: 300 }, { x: 300 + PLANTA_ATTACK_RANGE_X + 1, y: 300 })).toBe(false);
    expect(plantInRange({ x: 300, y: 300 }, { x: 300, y: 300 + PLANTA_ATTACK_RANGE_Y + 1 })).toBe(false);
  });

  it('su ataque sigue el intervalo PLANTA_ATTACK_INTERVAL_MS', () => {
    let elapsed = 0;
    let attacks = 0;
    for (let t = 0; t < PLANTA_ATTACK_INTERVAL_MS; t += 100) {
      const tick = tickEnemyAttack(elapsed, 100, true, PLANTA_ATTACK_INTERVAL_MS);
      elapsed = tick.elapsedMs;
      if (tick.attacks) attacks += 1;
    }
    expect(attacks).toBe(1);
  });
});

describe('murciélago: vuelo ondulante', () => {
  it('sube y baja alrededor de su Y base con BAT_BOB_AMPLITUDE_PX', () => {
    expect(batBobY(200, 0)).toBeCloseTo(200);
    expect(batBobY(200, BAT_BOB_PERIOD_MS / 4)).toBeCloseTo(200 + BAT_BOB_AMPLITUDE_PX);
    expect(batBobY(200, (3 * BAT_BOB_PERIOD_MS) / 4)).toBeCloseTo(200 - BAT_BOB_AMPLITUDE_PX);
  });
});

describe('reacción al golpe', () => {
  it('hurt dura HURT_DURATION_MS y luego termina', () => {
    expect(tickHurt(HURT_DURATION_MS, HURT_DURATION_MS - 1)).toBe(1);
    expect(tickHurt(HURT_DURATION_MS, HURT_DURATION_MS)).toBe(0);
  });
});

describe('drops de vida', () => {
  it('suelta vida con probabilidad ENEMY_LIFE_PICKUP_CHANCE (1 de cada 5)', () => {
    expect(dropsLife(0.19)).toBe(true);
    expect(dropsLife(0.2)).toBe(false);
  });

  it('la vida recuperada no supera la energía máxima', () => {
    expect(healFromLifePickup(PLAYER_MAX_ENERGY - 5, PLAYER_MAX_ENERGY)).toBe(PLAYER_MAX_ENERGY);
    expect(healFromLifePickup(50, PLAYER_MAX_ENERGY)).toBe(50 + ENEMY_LIFE_PICKUP_HEAL);
  });
});
