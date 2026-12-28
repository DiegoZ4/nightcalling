export function gainPower(power: number, max: number, perHit: number): number {
  return Math.min(max, power + perHit);
}

export function spendPower(power: number, max: number): number {
  return power >= max ? 0 : power;
}
