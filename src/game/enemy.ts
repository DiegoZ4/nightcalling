export interface EnemyAttackTick {
  readonly elapsedMs: number;
  readonly attacks: boolean;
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
