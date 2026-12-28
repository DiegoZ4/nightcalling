import {
  DAGA_MAX_ENERGY,
  ENEMIES_PER_WAVE,
  FANTASMA_MAX_ENERGY,
  GAME_WIDTH,
  MURCIELAGO_MAX_ENERGY,
  PLANTA_MAX_ENERGY,
  WAVE_END_MARGIN_PX,
  WAVE_SPACING_PX,
  WAVE_START_SCROLL_PX,
  WAVES_PER_ZONE,
  ZOMBI_MAX_ENERGY,
} from '../config';
import { depthRange, type ZoneId } from './stage';

export type EnemyKind = 'fantasma' | 'zombi' | 'daga' | 'murcielago' | 'planta';

const KINDS_BY_ZONE: Record<ZoneId, readonly EnemyKind[]> = {
  interior: ['daga', 'murcielago'],
  patio: ['fantasma', 'zombi'],
  vivero: ['planta'],
  boss: [],
};

const MAX_ENERGY_BY_KIND: Record<EnemyKind, number> = {
  fantasma: FANTASMA_MAX_ENERGY,
  zombi: ZOMBI_MAX_ENERGY,
  daga: DAGA_MAX_ENERGY,
  murcielago: MURCIELAGO_MAX_ENERGY,
  planta: PLANTA_MAX_ENERGY,
};

export function enemyKindsFor(zone: ZoneId): readonly EnemyKind[] {
  return KINDS_BY_ZONE[zone];
}

export function maxEnergyFor(kind: EnemyKind): number {
  return MAX_ENERGY_BY_KIND[kind];
}

export function pickEnemyKind(kinds: readonly EnemyKind[], roll: number): EnemyKind {
  return kinds[Math.min(kinds.length - 1, Math.floor(roll * kinds.length))];
}

export function spawnPoint(
  xMin: number,
  xMax: number,
  rollX: number,
  rollY: number,
): { x: number; y: number } {
  const { minY, maxY } = depthRange();
  return { x: xMin + rollX * (xMax - xMin), y: minY + rollY * (maxY - minY) };
}

export interface VisitState {
  readonly wavesCleared: number;
  readonly enemiesAlive: number;
  readonly nextTriggerX: number;
}

export function newVisit(tramoStart: number): VisitState {
  return { wavesCleared: 0, enemiesAlive: 0, nextTriggerX: tramoStart + WAVE_START_SCROLL_PX };
}

export function shouldStartWave(state: VisitState, playerX: number): boolean {
  return !isWaveActive(state) && state.wavesCleared < WAVES_PER_ZONE && playerX >= state.nextTriggerX;
}

export function startWave(state: VisitState): VisitState {
  return { ...state, enemiesAlive: ENEMIES_PER_WAVE };
}

export function enemyDefeated(state: VisitState, playerX: number, tramoEnd: number): VisitState {
  if (state.enemiesAlive <= 0) return state;
  const enemiesAlive = state.enemiesAlive - 1;
  if (enemiesAlive > 0) return { ...state, enemiesAlive };
  return {
    wavesCleared: state.wavesCleared + 1,
    enemiesAlive: 0,
    nextTriggerX: Math.min(playerX + WAVE_SPACING_PX, tramoEnd - WAVE_END_MARGIN_PX),
  };
}

export function isWaveActive(state: VisitState): boolean {
  return state.enemiesAlive > 0;
}
