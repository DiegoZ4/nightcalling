export function applyDamage(energy: number, damage: number): number {
  return Math.max(0, energy - damage);
}
