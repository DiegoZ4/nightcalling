import { describe, expect, it } from 'vitest';
import {
  AULLIDO_ATTACK_SPEED_MULT,
  AULLIDO_DURATION_MS,
  BLIND_DURATION_MS,
  COLMILLOS_STEAL_PER_HIT,
  DRACULA_POWER_STEAL,
  GARRAS_RUN_DAMAGE_MULT,
  RUN_ATTACK_DAMAGE,
  SLOW_MULT,
  STUN_DURATION_MS,
  VENDAS_HEAL_PER_HIT,
} from '../config';
import { attackDurationFor, drainEnergy, incomingDamage, passiveHealOnHit, passiveStealOnHit, powerEffectOf, runDamageMultiplier } from './characters';
import { applyStatus, canAttack, canMove, moveSpeedFor, NO_STATUS, tickStatus } from './enemy';
import { damageFor } from './attack';

describe('pasivos', () => {
  it('Vendas cura al golpear y no pasa del máximo', () => {
    expect(passiveHealOnHit('momia', 50, 100)).toBe(50 + VENDAS_HEAL_PER_HIT);
    expect(passiveHealOnHit('momia', 99, 100)).toBe(100);
  });

  it('solo Momia cura con Vendas', () => {
    expect(passiveHealOnHit('dracula', 50, 100)).toBe(50);
  });

  it('Colmillos roba energía al enemigo y la suma al jugador sin pasar del máximo', () => {
    const result = passiveStealOnHit('dracula', 100, 30, 100);
    expect(result.enemyEnergy).toBe(30 - COLMILLOS_STEAL_PER_HIT);
    expect(result.playerEnergy).toBe(100);
  });

  it('Colmillos no roba si el enemigo no tiene energía', () => {
    expect(passiveStealOnHit('dracula', 50, 0, 100)).toEqual({ playerEnergy: 50, enemyEnergy: 0 });
  });

  it('Armadura reduce el daño recibido y redondea al entero', () => {
    expect(incomingDamage('frankenstein', 5)).toBe(Math.round(5 * (1 - 0.25)));
    expect(incomingDamage('momia', 5)).toBe(5);
  });

  it('Garras multiplica el ataque de carrera de Hombre Lobo', () => {
    expect(runDamageMultiplier('lobo')).toBe(GARRAS_RUN_DAMAGE_MULT);
    expect(runDamageMultiplier('momia')).toBe(1);
    expect(damageFor('runAttack', runDamageMultiplier('lobo'))).toBe(Math.round(RUN_ATTACK_DAMAGE * GARRAS_RUN_DAMAGE_MULT));
  });
});

describe('poder por personaje', () => {
  it('cada personaje tiene su efecto', () => {
    expect(powerEffectOf('momia')).toMatchObject({ blindMs: BLIND_DURATION_MS, slowMs: BLIND_DURATION_MS });
    expect(powerEffectOf('dracula')).toMatchObject({ stealEnergy: DRACULA_POWER_STEAL });
    expect(powerEffectOf('frankenstein')).toMatchObject({ stunMs: STUN_DURATION_MS });
    expect(powerEffectOf('lobo')).toMatchObject({ buffMs: AULLIDO_DURATION_MS });
  });

  it('el robo del poder de Drácula no supera la energía del enemigo ni el máximo', () => {
    expect(drainEnergy(30, 95, DRACULA_POWER_STEAL, 100)).toEqual({ enemyEnergy: 20, playerEnergy: 100 });
    expect(drainEnergy(5, 50, DRACULA_POWER_STEAL, 100)).toEqual({ enemyEnergy: 0, playerEnergy: 55 });
  });

  it('el aullido acorta la duración del golpe', () => {
    expect(attackDurationFor(300, false)).toBe(300);
    expect(attackDurationFor(300, true)).toBeCloseTo(300 / AULLIDO_ATTACK_SPEED_MULT);
  });
});

describe('estado del enemigo', () => {
  it('ceguera impide atacar y el aturdido impide atacar y moverse', () => {
    const blind = applyStatus(NO_STATUS, { blindMs: BLIND_DURATION_MS, slowMs: 0, stunMs: 0 });
    expect(canAttack(blind)).toBe(false);
    expect(canMove(blind)).toBe(true);

    const stun = applyStatus(NO_STATUS, { blindMs: 0, slowMs: 0, stunMs: STUN_DURATION_MS });
    expect(canAttack(stun)).toBe(false);
    expect(canMove(stun)).toBe(false);
  });

  it('lentitud reduce la velocidad con SLOW_MULT', () => {
    const slowed = applyStatus(NO_STATUS, { blindMs: 0, slowMs: BLIND_DURATION_MS, stunMs: 0 });
    expect(moveSpeedFor(slowed, 60)).toBe(60 * SLOW_MULT);
    expect(moveSpeedFor(NO_STATUS, 60)).toBe(60);
  });

  it('los efectos caducan con el tiempo', () => {
    const blind = applyStatus(NO_STATUS, { blindMs: 100, slowMs: 0, stunMs: 0 });
    expect(canAttack(tickStatus(blind, 99))).toBe(false);
    expect(canAttack(tickStatus(blind, 100))).toBe(true);
  });
});
