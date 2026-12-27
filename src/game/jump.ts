export function stepJump(
  elapsedMs: number | null,
  jumpPressed: boolean,
  deltaMs: number,
  durationMs: number,
): number | null {
  if (elapsedMs === null) return jumpPressed ? 0 : null;
  const next = elapsedMs + deltaMs;
  return next < durationMs ? next : null;
}

export function jumpLift(elapsedMs: number | null, durationMs: number, maxHeight: number): number {
  if (elapsedMs === null) return 0;
  return maxHeight * Math.sin((Math.PI * elapsedMs) / durationMs);
}
