import type { AttackKind } from '../game/attack';

export const POSE_COLORS = { idle: 0x4aa3ff, run: 0xf4a261, jump: 0x7bd389 };

export const ATTACK_COLORS: Record<AttackKind, number> = {
  punch: 0xffd166,
  kick: 0xef476f,
  special: 0x9b5de5,
  runAttack: 0x06d6a0,
  jumpAttack: 0x118ab2,
  power: 0xffffff,
};
