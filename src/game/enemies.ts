import {
  ATTACK_RANGE_Y,
  BAT_BOB_AMPLITUDE_PX,
  BAT_BOB_PERIOD_MS,
  ENEMY_LIFE_PICKUP_CHANCE,
  ENEMY_LIFE_PICKUP_HEAL,
  FIGHTER_WIDTH,
  HURT_DURATION_MS,
  PLANTA_ATTACK_RANGE_X,
  PLANTA_ATTACK_RANGE_Y,
  ZOMBI_BREAKFREE_HITS,
  ZOMBI_BREAKFREE_WINDOW_MS,
  ZOMBI_DRAIN_PER_SECOND,
} from '../config';

export interface Point {
  readonly x: number;
  readonly y: number;
}

export function chaseStep(from: Point, target: Point, speed: number, deltaMs: number): Point {
  const maxStep = (speed * deltaMs) / 1000;
  const dx = target.x - from.x;
  const dy = target.y - from.y;
  const distance = Math.hypot(dx, dy);
  if (distance <= maxStep) return { x: target.x, y: target.y };
  return {
    x: from.x + (dx / distance) * maxStep,
    y: from.y + (dy / distance) * maxStep,
  };
}

export function daggerFall(y: number, speed: number, deltaMs: number): number {
  return y + (speed * deltaMs) / 1000;
}

export function daggerHitsPlayer(
  dagger: Point,
  player: Point,
  airborne: boolean,
): boolean {
  if (airborne) return false;
  return Math.abs(dagger.x - player.x) <= FIGHTER_WIDTH / 2 && Math.abs(dagger.y - player.y) <= ATTACK_RANGE_Y;
}

export function batCross(x: number, direction: -1 | 1, speed: number, deltaMs: number): number {
  return x + (direction * speed * deltaMs) / 1000;
}

export function batTouchesPlayer(bat: Point, player: Point): boolean {
  return Math.abs(bat.x - player.x) <= FIGHTER_WIDTH && Math.abs(bat.y - player.y) <= ATTACK_RANGE_Y;
}

export function batBobY(baseY: number, elapsedMs: number): number {
  return baseY + BAT_BOB_AMPLITUDE_PX * Math.sin((2 * Math.PI * elapsedMs) / BAT_BOB_PERIOD_MS);
}

export function plantInRange(plant: Point, player: Point): boolean {
  return Math.abs(plant.x - player.x) <= PLANTA_ATTACK_RANGE_X && Math.abs(plant.y - player.y) <= PLANTA_ATTACK_RANGE_Y;
}

export function tickHurt(hurtMs: number, deltaMs: number): number {
  return Math.max(0, hurtMs - deltaMs);
}

export function zombieDrain(deltaMs: number): number {
  return (ZOMBI_DRAIN_PER_SECOND * deltaMs) / 1000;
}

export interface BreakFreeState {
  readonly hits: number;
  readonly lastHitAt: number | null;
}

export const NO_BREAK_FREE: BreakFreeState = { hits: 0, lastHitAt: null };

export function registerBreakFreeHit(state: BreakFreeState, now: number): { state: BreakFreeState; released: boolean } {
  const continues = state.lastHitAt !== null && now - state.lastHitAt <= ZOMBI_BREAKFREE_WINDOW_MS;
  const hits = (continues ? state.hits : 0) + 1;
  const next: BreakFreeState = { hits, lastHitAt: now };
  return { state: next, released: hits >= ZOMBI_BREAKFREE_HITS };
}

export function dropsLife(roll: number): boolean {
  return roll < ENEMY_LIFE_PICKUP_CHANCE;
}

export function healFromLifePickup(energy: number, maxEnergy: number): number {
  return Math.min(maxEnergy, energy + ENEMY_LIFE_PICKUP_HEAL);
}
