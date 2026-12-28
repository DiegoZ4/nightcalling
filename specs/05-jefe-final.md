# 05. Jefe final

**Estado:** implementado
**Depende de:** 03-personajes

## Objetivo

Reglas de energía y fases del jefe final: cuánto le quita el poder del jugador, cuándo entra en fase 2 y cuándo queda derrotado. Los ataques, la barra del HUD, la pantalla de victoria y el Game Over de la pelea están en `11-jefe-escena`.

## Identidad

- Nombre provisional: *El Espectro Culturista* (ES) / *The Muscle Specter* (EN). Clave de localización: `boss.name`.

## Requisitos

- Cada uso del ataque de poder del jugador DEBE quitarle 1/4 de su energía total.
- El jefe NO DEBE ser eliminado por el ataque de poder de forma instantánea.
- El jefe DEBE entrar en fase 2 al 50% de energía, una sola vez.
- Al llegar a 0 de energía, el jefe DEBE quedar derrotado.

## Valores de ajuste

| Clave | Valor | Notas |
| --- | --- | --- |
| `BOSS_MAX_ENERGY` | 400 | Supuesto. Con 1/4 por poder, se necesitan 4 usos. |
| `BOSS_PHASE2_THRESHOLD` | 0.5 | Aprobado. |
| `BOSS_POWER_DAMAGE_FRACTION` | 0.25 | Aprobado. |

## Casos límite

- Si el jugador usa el poder dos veces seguidas, el segundo uso DEBE descontar 1/4 de la energía total igualmente.

## Fuera de alcance

- Mecánicas de ataque del jefe, fase 2 en combate y pausas: `11-jefe-escena`.
- Barra de energía en el HUD: `11-jefe-escena` (usa `07-hud`).
- Pantalla de victoria: `11-jefe-escena`.
- Game Over al perder la última vida en la pelea: `11-jefe-escena` (usa `10-game-over`).

## Supuestos

- `BOSS_MAX_ENERGY` es una propuesta para ajustar en pruebas.

## Criterios de aceptación

- [x] El daño del poder contra el jefe es exactamente 1/4 de su energía total.
- [x] La fase 2 se activa una sola vez al 50%.
- [x] Las pruebas de daño del jefe están en `src/game/`.
