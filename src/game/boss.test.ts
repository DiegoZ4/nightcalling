import { describe, expect, it } from 'vitest';
import { BOSS_MAX_ENERGY, BOSS_PHASE2_THRESHOLD, BOSS_POWER_DAMAGE_FRACTION } from '../config';
import { applyPowerToBoss, bossDefeated, bossPhaseFor, bossPowerDamage } from './boss';

describe('jefe: daño del poder', () => {
  it('cada uso quita exactamente 1/4 de la energía total', () => {
    expect(BOSS_POWER_DAMAGE_FRACTION).toBe(0.25);
    expect(bossPowerDamage()).toBe(BOSS_MAX_ENERGY / 4);
    expect(applyPowerToBoss(BOSS_MAX_ENERGY)).toBe(BOSS_MAX_ENERGY * 0.75);
  });

  it('dos usos seguidos descuentan 1/4 cada uno', () => {
    const afterFirst = applyPowerToBoss(BOSS_MAX_ENERGY);
    const afterSecond = applyPowerToBoss(afterFirst);
    expect(afterFirst - afterSecond).toBe(BOSS_MAX_ENERGY / 4);
  });

  it('la energía nunca baja de 0', () => {
    expect(applyPowerToBoss(10)).toBe(0);
  });

  it('cuatro usos vacían la energía del jefe', () => {
    let energy = BOSS_MAX_ENERGY;
    for (let i = 0; i < 4; i++) energy = applyPowerToBoss(energy);
    expect(energy).toBe(0);
    expect(bossDefeated(energy)).toBe(true);
  });
});

describe('jefe: fase 2', () => {
  it('el umbral es el 50% de la energía', () => {
    expect(BOSS_PHASE2_THRESHOLD).toBe(0.5);
  });

  it('se activa al llegar al 50% y no antes', () => {
    expect(bossPhaseFor(1, BOSS_MAX_ENERGY, BOSS_MAX_ENERGY)).toBe(1);
    expect(bossPhaseFor(1, BOSS_MAX_ENERGY / 2 + 1, BOSS_MAX_ENERGY)).toBe(1);
    expect(bossPhaseFor(1, BOSS_MAX_ENERGY / 2, BOSS_MAX_ENERGY)).toBe(2);
  });

  it('una vez en fase 2 no vuelve a la fase 1', () => {
    expect(bossPhaseFor(2, BOSS_MAX_ENERGY, BOSS_MAX_ENERGY)).toBe(2);
  });

  it('se activa una sola vez a lo largo de la pelea', () => {
    let phase: 1 | 2 = 1;
    let activations = 0;
    let energy = BOSS_MAX_ENERGY;
    for (let i = 0; i < 4; i++) {
      energy = applyPowerToBoss(energy);
      const next = bossPhaseFor(phase, energy);
      if (phase === 1 && next === 2) activations++;
      phase = next;
    }
    expect(activations).toBe(1);
    expect(phase).toBe(2);
  });
});

describe('jefe: derrota', () => {
  it('el escenario se completa solo al llegar a 0 de energía', () => {
    expect(bossDefeated(1)).toBe(false);
    expect(bossDefeated(0)).toBe(true);
  });
});
