import { describe, expect, it } from 'vitest';
import { LIVES, PLAYER_MAX_ENERGY } from '../config';
import { resolveEnergy } from './lives';

describe('vidas', () => {
  it('sin energía en 0 no cambia nada', () => {
    expect(resolveEnergy(LIVES, 1, PLAYER_MAX_ENERGY)).toEqual({ lives: LIVES, energy: 1, gameOver: false });
  });

  it('al llegar a 0 pierde una vida y reaparece con energía completa', () => {
    expect(resolveEnergy(LIVES, 0, PLAYER_MAX_ENERGY)).toEqual({
      lives: LIVES - 1,
      energy: PLAYER_MAX_ENERGY,
      gameOver: false,
    });
  });

  it('en la última vida, llegar a 0 es fin de partida sin reaparecer', () => {
    expect(resolveEnergy(1, 0, PLAYER_MAX_ENERGY)).toEqual({ lives: 0, energy: 0, gameOver: true });
  });
});
