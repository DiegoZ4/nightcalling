import { describe, expect, it } from 'vitest';
import {
  ENEMIES_PER_WAVE,
  WAVE_END_MARGIN_PX,
  WAVE_SPACING_PX,
  WAVE_START_SCROLL_PX,
  WAVES_PER_ZONE,
} from '../config';
import { depthRange } from './stage';
import {
  enemyDefeated,
  enemyKindsFor,
  isWaveActive,
  newVisit,
  pickEnemyKind,
  shouldStartWave,
  spawnPoint,
  startWave,
} from './waves';

const TRAMO_START = 2400;
const TRAMO_END = TRAMO_START + 1200;

function defeatWave(state: ReturnType<typeof startWave>, playerX: number) {
  let next = state;
  for (let i = 0; i < ENEMIES_PER_WAVE; i++) next = enemyDefeated(next, playerX, TRAMO_END);
  return next;
}

describe('tipos de enemigo por zona', () => {
  it('cada zona usa los enemigos de la tabla', () => {
    expect(enemyKindsFor('interior')).toEqual(['daga', 'murcielago']);
    expect(enemyKindsFor('patio')).toEqual(['fantasma', 'zombi']);
    expect(enemyKindsFor('vivero')).toEqual(['planta']);
  });

  it('el tipo se elige según la tirada', () => {
    const kinds = enemyKindsFor('interior');
    expect(pickEnemyKind(kinds, 0)).toBe('daga');
    expect(pickEnemyKind(kinds, 0.99)).toBe('murcielago');
  });
});

describe('posición de aparición', () => {
  it('los enemigos aparecen entre xMin y xMax y dentro de la franja de profundidad', () => {
    const { minY, maxY } = depthRange();
    const left = spawnPoint(800, 1600, 0, 0);
    const right = spawnPoint(800, 1600, 0.999, 0.999);
    expect(left.x).toBe(800);
    expect(right.x).toBeLessThan(1600);
    expect(left.y).toBe(minY);
    expect(right.y).toBeLessThanOrEqual(maxY);
  });
});

describe('disparo de oleadas por scroll', () => {
  it('la oleada 1 se dispara a WAVE_START_SCROLL_PX desde el inicio del tramo', () => {
    const visit = newVisit(TRAMO_START);
    expect(shouldStartWave(visit, TRAMO_START + WAVE_START_SCROLL_PX - 1)).toBe(false);
    expect(shouldStartWave(visit, TRAMO_START + WAVE_START_SCROLL_PX)).toBe(true);
  });

  it('una oleada activa no dispara otra', () => {
    const active = startWave(newVisit(TRAMO_START));
    expect(shouldStartWave(active, TRAMO_END)).toBe(false);
  });

  it('la siguiente oleada se dispara WAVE_SPACING_PX después de donde se derrotó la anterior', () => {
    const clearedAt = TRAMO_START + 300;
    const state = defeatWave(startWave(newVisit(TRAMO_START)), clearedAt);
    expect(state.wavesCleared).toBe(1);
    expect(shouldStartWave(state, clearedAt + WAVE_SPACING_PX - 1)).toBe(false);
    expect(shouldStartWave(state, clearedAt + WAVE_SPACING_PX)).toBe(true);
  });

  it('ningún disparo ocurre a menos de WAVE_END_MARGIN_PX del final del tramo', () => {
    const cap = TRAMO_END - WAVE_END_MARGIN_PX;
    const state = defeatWave(startWave(newVisit(TRAMO_START)), TRAMO_START + 900);
    expect(shouldStartWave(state, cap - 1)).toBe(false);
    expect(shouldStartWave(state, cap)).toBe(true);
  });
});

describe('oleadas de una visita', () => {
  it('derrotar los enemigos de una oleada la completa y deja el scroll libre', () => {
    let state = startWave(newVisit(TRAMO_START));
    expect(isWaveActive(state)).toBe(true);
    state = defeatWave(state, TRAMO_START + 300);
    expect(state.wavesCleared).toBe(1);
    expect(state.enemiesAlive).toBe(0);
    expect(isWaveActive(state)).toBe(false);
  });

  it('tras WAVES_PER_ZONE oleadas no se dispara ninguna más', () => {
    let state = newVisit(TRAMO_START);
    for (let wave = 0; wave < WAVES_PER_ZONE; wave++) {
      state = defeatWave(startWave(state), state.nextTriggerX);
    }
    expect(state.wavesCleared).toBe(WAVES_PER_ZONE);
    expect(shouldStartWave(state, TRAMO_END * 10)).toBe(false);
  });

  it('derrotar a un enemigo cuando no quedan no cambia el estado', () => {
    const done = { wavesCleared: WAVES_PER_ZONE, enemiesAlive: 0, nextTriggerX: 0 };
    expect(enemyDefeated(done, 0, TRAMO_END)).toEqual(done);
  });
});
