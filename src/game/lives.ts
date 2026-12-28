export interface EnergyOutcome {
  readonly lives: number;
  readonly energy: number;
  readonly gameOver: boolean;
}

export function resolveEnergy(lives: number, energy: number, maxEnergy: number): EnergyOutcome {
  if (energy > 0) return { lives, energy, gameOver: false };
  const remaining = Math.max(0, lives - 1);
  return {
    lives: remaining,
    energy: remaining > 0 ? maxEnergy : 0,
    gameOver: remaining === 0,
  };
}
