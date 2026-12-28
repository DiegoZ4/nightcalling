import { describe, expect, it } from 'vitest';
import { POWER_MAX, POWER_PER_HIT } from '../config';
import { gainPower, spendPower } from './power';

describe('barra de poder', () => {
  it('cada golpe suma POWER_PER_HIT sin pasar del máximo', () => {
    expect(gainPower(0, POWER_MAX, POWER_PER_HIT)).toBe(POWER_PER_HIT);
    expect(gainPower(POWER_MAX - 1, POWER_MAX, POWER_PER_HIT)).toBe(POWER_MAX);
  });

  it('usar el poder con la barra llena la vacía', () => {
    expect(spendPower(POWER_MAX, POWER_MAX)).toBe(0);
  });

  it('usar el poder con la barra sin llenar no la cambia', () => {
    expect(spendPower(POWER_MAX - 5, POWER_MAX)).toBe(POWER_MAX - 5);
  });
});
