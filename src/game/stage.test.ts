import { describe, expect, it } from 'vitest';
import {
  BOSS_ENTRY_FADE_MS,
  BOSS_ROOM_SCREENS,
  ENEMIES_PER_WAVE,
  GAME_HEIGHT,
  GAME_WIDTH,
  WAVES_PER_ZONE,
  ZONE_DEPTH_MAX_PCT,
  ZONE_DEPTH_MIN_PCT,
  ZONE_SCREENS,
} from '../config';
import {
  bossFadeAlpha,
  bossFadeDone,
  canLeaveTramo,
  clampDepth,
  depthRange,
  isWaveDefeated,
  STAGE_SEQUENCE,
  stageWidth,
  tramoStartX,
} from './stage';

describe('secuencia de tramos', () => {
  it('recorre Interior, Patio, Interior, Vivero, Interior y Sala del jefe en orden', () => {
    expect(STAGE_SEQUENCE.map((tramo) => tramo.zone)).toEqual([
      'interior',
      'patio',
      'interior',
      'vivero',
      'interior',
      'boss',
    ]);
  });

  it('cada tramo de recorrido mide ZONE_SCREENS pantallas y la sala del jefe BOSS_ROOM_SCREENS', () => {
    const screens = STAGE_SEQUENCE.map((tramo) => tramo.screens);
    expect(screens).toEqual([ZONE_SCREENS, ZONE_SCREENS, ZONE_SCREENS, ZONE_SCREENS, ZONE_SCREENS, BOSS_ROOM_SCREENS]);
    expect(stageWidth()).toBe((5 * ZONE_SCREENS + BOSS_ROOM_SCREENS) * GAME_WIDTH);
  });

  it('calcula el inicio de cada tramo en X', () => {
    expect(tramoStartX(0)).toBe(0);
    expect(tramoStartX(1)).toBe(ZONE_SCREENS * GAME_WIDTH);
    expect(tramoStartX(5)).toBe(5 * ZONE_SCREENS * GAME_WIDTH);
  });
});

describe('oleadas y paso entre zonas', () => {
  it('una ola se completa al derrotar ENEMIES_PER_WAVE enemigos', () => {
    expect(isWaveDefeated(ENEMIES_PER_WAVE - 1)).toBe(false);
    expect(isWaveDefeated(ENEMIES_PER_WAVE)).toBe(true);
  });

  it('no se puede pasar de una zona con oleadas hasta completar WAVES_PER_ZONE', () => {
    const interior = STAGE_SEQUENCE[0];
    expect(canLeaveTramo(interior, WAVES_PER_ZONE - 1)).toBe(false);
    expect(canLeaveTramo(interior, WAVES_PER_ZONE)).toBe(true);
  });

  it('la sala del jefe no tiene oleadas y se puede dejar sin ellas', () => {
    expect(canLeaveTramo(STAGE_SEQUENCE[5], 0)).toBe(true);
  });
});

describe('profundidad por zona', () => {
  it('la franja va de ZONE_DEPTH_MIN_PCT a ZONE_DEPTH_MAX_PCT de la altura de pantalla', () => {
    expect(depthRange()).toEqual({
      minY: GAME_HEIGHT * ZONE_DEPTH_MIN_PCT,
      maxY: GAME_HEIGHT * ZONE_DEPTH_MAX_PCT,
    });
  });

  it('el jugador no sale de la franja al moverse en profundidad', () => {
    const { minY, maxY } = depthRange();
    expect(clampDepth(minY - 50)).toBe(minY);
    expect(clampDepth(maxY + 50)).toBe(maxY);
    expect(clampDepth((minY + maxY) / 2)).toBe((minY + maxY) / 2);
  });
});

describe('entrada del jefe', () => {
  it('el fade sube de 0 a 1 en BOSS_ENTRY_FADE_MS y se queda en 1', () => {
    expect(bossFadeAlpha(0)).toBe(0);
    expect(bossFadeAlpha(BOSS_ENTRY_FADE_MS / 2)).toBe(0.5);
    expect(bossFadeAlpha(BOSS_ENTRY_FADE_MS * 2)).toBe(1);
  });

  it('la pelea empieza solo cuando el fade termina', () => {
    expect(bossFadeDone(BOSS_ENTRY_FADE_MS - 1)).toBe(false);
    expect(bossFadeDone(BOSS_ENTRY_FADE_MS)).toBe(true);
  });
});
