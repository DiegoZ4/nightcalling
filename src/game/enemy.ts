import { SLOW_MULT } from '../config';

export interface EnemyAttackTick {
  readonly elapsedMs: number;
  readonly attacks: boolean;
}

export interface EnemyStatus {
  readonly blindMs: number;
  readonly slowMs: number;
  readonly stunMs: number;
}

export const NO_STATUS: EnemyStatus = { blindMs: 0, slowMs: 0, stunMs: 0 };

export function applyStatus(status: EnemyStatus, effect: EnemyStatus): EnemyStatus {
  return {
    blindMs: Math.max(status.blindMs, effect.blindMs),
    slowMs: Math.max(status.slowMs, effect.slowMs),
    stunMs: Math.max(status.stunMs, effect.stunMs),
  };
}

export function tickStatus(status: EnemyStatus, deltaMs: number): EnemyStatus {
  return {
    blindMs: Math.max(0, status.blindMs - deltaMs),
    slowMs: Math.max(0, status.slowMs - deltaMs),
    stunMs: Math.max(0, status.stunMs - deltaMs),
  };
}

export function canAttack(status: EnemyStatus): boolean {
  return status.blindMs === 0 && status.stunMs === 0;
}

export function canMove(status: EnemyStatus): boolean {
  return status.stunMs === 0;
}

export function moveSpeedFor(status: EnemyStatus, baseSpeed: number): number {
  return status.slowMs > 0 ? baseSpeed * SLOW_MULT : baseSpeed;
}

export function tickEnemyAttack(
  elapsedMs: number,
  deltaMs: number,
  inRange: boolean,
  intervalMs: number,
): EnemyAttackTick {
  if (!inRange) return { elapsedMs, attacks: false };
  const next = elapsedMs + deltaMs;
  if (next >= intervalMs) return { elapsedMs: 0, attacks: true };
  return { elapsedMs: next, attacks: false };
}
