import { ATTACK_DURATION_MS, KICK_DAMAGE, PUNCH_DAMAGE } from '../config';

export type AttackKind = 'punch' | 'kick';

export interface Attack {
  readonly kind: AttackKind;
  readonly remainingMs: number;
  readonly landed: boolean;
}

export function startAttack(current: Attack | null, pressed: readonly AttackKind[]): Attack | null {
  if (current) return current;
  const kind = pressed[0];
  if (!kind) return null;
  return { kind, remainingMs: ATTACK_DURATION_MS, landed: false };
}

export function tickAttack(attack: Attack, deltaMs: number): Attack | null {
  const remainingMs = attack.remainingMs - deltaMs;
  return remainingMs > 0 ? { ...attack, remainingMs } : null;
}

export function landHit(
  attack: Attack,
  inRange: boolean,
  targetEnergy: number,
): { attack: Attack; damage: number } {
  if (attack.landed || !inRange || targetEnergy <= 0) return { attack, damage: 0 };
  const damage = attack.kind === 'punch' ? PUNCH_DAMAGE : KICK_DAMAGE;
  return { attack: { ...attack, landed: true }, damage };
}
