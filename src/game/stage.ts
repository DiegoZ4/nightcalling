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
import { clamp } from './movement';

export type ZoneId = 'interior' | 'patio' | 'vivero' | 'boss';

export interface Tramo {
  readonly zone: ZoneId;
  readonly screens: number;
  readonly hasWaves: boolean;
}

export const STAGE_SEQUENCE: readonly Tramo[] = [
  { zone: 'interior', screens: ZONE_SCREENS, hasWaves: true },
  { zone: 'patio', screens: ZONE_SCREENS, hasWaves: true },
  { zone: 'interior', screens: ZONE_SCREENS, hasWaves: true },
  { zone: 'vivero', screens: ZONE_SCREENS, hasWaves: true },
  { zone: 'interior', screens: ZONE_SCREENS, hasWaves: true },
  { zone: 'boss', screens: BOSS_ROOM_SCREENS, hasWaves: false },
];

export function tramoStartX(index: number, sequence: readonly Tramo[] = STAGE_SEQUENCE): number {
  return sequence.slice(0, index).reduce((sum, tramo) => sum + tramo.screens * GAME_WIDTH, 0);
}

export function stageWidth(sequence: readonly Tramo[] = STAGE_SEQUENCE): number {
  return tramoStartX(sequence.length, sequence);
}

export interface DepthRange {
  readonly minY: number;
  readonly maxY: number;
}

export function depthRange(): DepthRange {
  return { minY: GAME_HEIGHT * ZONE_DEPTH_MIN_PCT, maxY: GAME_HEIGHT * ZONE_DEPTH_MAX_PCT };
}

export function clampDepth(y: number, range: DepthRange = depthRange()): number {
  return clamp(y, range.minY, range.maxY);
}

export function isWaveDefeated(enemiesDefeated: number): boolean {
  return enemiesDefeated >= ENEMIES_PER_WAVE;
}

export function canLeaveTramo(tramo: Tramo, wavesCleared: number): boolean {
  return !tramo.hasWaves || wavesCleared >= WAVES_PER_ZONE;
}

export function bossFadeAlpha(elapsedMs: number): number {
  return clamp(elapsedMs / BOSS_ENTRY_FADE_MS, 0, 1);
}

export function bossFadeDone(elapsedMs: number): boolean {
  return elapsedMs >= BOSS_ENTRY_FADE_MS;
}
