import {
  ARMADURA_DAMAGE_REDUCTION,
  AULLIDO_ATTACK_SPEED_MULT,
  AULLIDO_DURATION_MS,
  BLIND_DURATION_MS,
  COLMILLOS_STEAL_PER_HIT,
  DRACULA_POWER_STEAL,
  GARRAS_RUN_DAMAGE_MULT,
  STUN_DURATION_MS,
  VENDAS_HEAL_PER_HIT,
} from '../config';

export type CharacterId = 'momia' | 'dracula' | 'frankenstein' | 'lobo';

export interface PowerEffect {
  readonly blindMs: number;
  readonly slowMs: number;
  readonly stunMs: number;
  readonly stealEnergy: number;
  readonly buffMs: number;
}

const NO_EFFECT: PowerEffect = { blindMs: 0, slowMs: 0, stunMs: 0, stealEnergy: 0, buffMs: 0 };

export function powerEffectOf(character: CharacterId): PowerEffect {
  switch (character) {
    case 'momia':
      return { ...NO_EFFECT, blindMs: BLIND_DURATION_MS, slowMs: BLIND_DURATION_MS };
    case 'dracula':
      return { ...NO_EFFECT, stealEnergy: DRACULA_POWER_STEAL };
    case 'frankenstein':
      return { ...NO_EFFECT, stunMs: STUN_DURATION_MS };
    case 'lobo':
      return { ...NO_EFFECT, buffMs: AULLIDO_DURATION_MS };
  }
}

export function passiveHealOnHit(character: CharacterId, energy: number, maxEnergy: number): number {
  if (character !== 'momia') return energy;
  return Math.min(maxEnergy, energy + VENDAS_HEAL_PER_HIT);
}

export function passiveStealOnHit(
  character: CharacterId,
  playerEnergy: number,
  enemyEnergy: number,
  maxEnergy: number,
): { playerEnergy: number; enemyEnergy: number } {
  if (character !== 'dracula') return { playerEnergy, enemyEnergy };
  return drainEnergy(enemyEnergy, playerEnergy, COLMILLOS_STEAL_PER_HIT, maxEnergy);
}

export function drainEnergy(
  fromEnergy: number,
  toEnergy: number,
  amount: number,
  toMax: number,
): { playerEnergy: number; enemyEnergy: number } {
  const stolen = Math.min(amount, fromEnergy);
  return { enemyEnergy: fromEnergy - stolen, playerEnergy: Math.min(toMax, toEnergy + stolen) };
}

export function incomingDamage(character: CharacterId, damage: number): number {
  if (character !== 'frankenstein') return damage;
  return Math.round(damage * (1 - ARMADURA_DAMAGE_REDUCTION));
}

export function runDamageMultiplier(character: CharacterId): number {
  return character === 'lobo' ? GARRAS_RUN_DAMAGE_MULT : 1;
}

export function attackDurationFor(baseMs: number, buffed: boolean): number {
  return buffed ? baseMs / AULLIDO_ATTACK_SPEED_MULT : baseMs;
}
