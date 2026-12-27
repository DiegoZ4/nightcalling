import type { AttackKind } from './attack';

export type ButtonKind = 'punch' | 'kick';
export type ButtonStart = ButtonKind | 'special';

export interface ButtonBuffer {
  readonly punchAt: number | null;
  readonly kickAt: number | null;
  readonly pending: { readonly kind: ButtonKind; readonly at: number } | null;
}

export const EMPTY_BUFFER: ButtonBuffer = { punchAt: null, kickAt: null, pending: null };

export function isDoubleTap(previousTapAt: number | null, now: number, windowMs: number): boolean {
  return previousTapAt !== null && now - previousTapAt <= windowMs;
}

export function speedFor(runDirection: -1 | 0 | 1, dirX: number, runSpeed: number, walkSpeed: number): number {
  return runDirection !== 0 && dirX === runDirection ? runSpeed : walkSpeed;
}

export function canFirePower(power: number, max: number): boolean {
  return power >= max;
}

export function readButtons(
  buffer: ButtonBuffer,
  pressed: readonly ButtonKind[],
  now: number,
  windowMs: number,
  attackActive: boolean,
): { buffer: ButtonBuffer; start: ButtonStart | null } {
  let { punchAt, kickAt, pending } = buffer;
  for (const kind of pressed) {
    if (kind === 'punch') punchAt = now;
    else kickAt = now;
  }

  if (attackActive) return { buffer: { punchAt, kickAt, pending: null }, start: null };

  if (pressed.length > 0 && punchAt !== null && kickAt !== null && Math.abs(punchAt - kickAt) <= windowMs) {
    return { buffer: EMPTY_BUFFER, start: 'special' };
  }

  if (pressed.length > 0 && pending === null) pending = { kind: pressed[0], at: now };

  if (pending && now - pending.at >= windowMs) {
    return { buffer: { punchAt, kickAt, pending: null }, start: pending.kind };
  }

  return { buffer: { punchAt, kickAt, pending }, start: null };
}

export function attackKindFor(
  start: ButtonStart | null,
  context: { running: boolean; airborne: boolean },
): AttackKind | null {
  if (start === null) return null;
  if (start === 'special') return 'special';
  if (context.airborne) return 'jumpAttack';
  if (context.running) return 'runAttack';
  return start;
}
