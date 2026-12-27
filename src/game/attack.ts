import { ATTACK_DURATION_MS, KICK_DAMAGE, PUNCH_DAMAGE, RUN_ATTACK_DAMAGE } from '../config';

export type AttackKind = 'punch' | 'kick' | 'special' | 'runAttack' | 'jumpAttack' | 'power';

export interface Attack {
  readonly kind: AttackKind;
  readonly remainingMs: number;
  readonly landed: boolean;
}

export function startAttack(current: Attack | null, kind: AttackKind | null): Attack | null {
  if (current) return current;
  if (!kind) return null;
  return { kind, remainingMs: ATTACK_DURATION_MS, landed: false };
}

export function tickAttack(attack: Attack, deltaMs: number): Attack | null {
  const remainingMs = attack.remainingMs - deltaMs;
  return remainingMs > 0 ? { ...attack, remainingMs } : null;
}

export function damageFor(kind: AttackKind): number {
  if (kind === 'punch') return PUNCH_DAMAGE;
  if (kind === 'kick') return KICK_DAMAGE;
  if (kind === 'runAttack') return RUN_ATTACK_DAMAGE;
  return 0;
}

export function landHit(
  attack: Attack,
  inRange: boolean,
  targetEnergy: number,
): { attack: Attack; damage: number } {
  if (attack.landed || !inRange || targetEnergy <= 0) return { attack, damage: 0 };
  return { attack: { ...attack, landed: true }, damage: damageFor(attack.kind) };
}
