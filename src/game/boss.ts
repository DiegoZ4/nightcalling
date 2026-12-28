import { BOSS_MAX_ENERGY, BOSS_PHASE2_THRESHOLD, BOSS_POWER_DAMAGE_FRACTION } from '../config';
import { applyDamage } from './energy';

export type BossPhase = 1 | 2;

export function bossPowerDamage(maxEnergy: number = BOSS_MAX_ENERGY): number {
  return maxEnergy * BOSS_POWER_DAMAGE_FRACTION;
}

export function applyPowerToBoss(energy: number, maxEnergy: number = BOSS_MAX_ENERGY): number {
  return applyDamage(energy, bossPowerDamage(maxEnergy));
}

export function bossPhaseFor(current: BossPhase, energy: number, maxEnergy: number = BOSS_MAX_ENERGY): BossPhase {
  if (current === 2) return 2;
  return energy <= maxEnergy * BOSS_PHASE2_THRESHOLD ? 2 : 1;
}

export function bossDefeated(energy: number): boolean {
  return energy <= 0;
}
