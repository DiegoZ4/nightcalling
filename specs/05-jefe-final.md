# 05. Jefe final

**Estado:** aprobado
**Depende de:** 03-personajes, 07-hud, 10-game-over

## Objetivo

Un jefe final al terminar el escenario. Es un fantasma musculoso.

## Identidad

- Nombre provisional: *El Espectro Culturista* (ES) / *The Muscle Specter* (EN). Clave de localización: `boss.name`.

## Mecánicas

- **Embestida:** carga en línea recta contra el jugador y puede chocar con él.
- **Golpe de suelo:** onda de choque que obliga a saltar para evitarla.
- **Ectoplasma:** lanza bolas en tres direcciones.
- **Fase 2 (al 50% de energía):** más rápido y combina ataques en secuencia.

## Requisitos

- El jefe DEBE tener una barra de energía visible en el HUD (`07-hud`).
- Cada uso del ataque de poder del jugador DEBE quitarle 1/4 de su energía total.
- Al llegar a 0 de energía, el jefe DEBE completar el escenario.
- El jefe DEBE entrar en fase 2 al 50% de energía, una sola vez.
- El jefe NO DEBE ser eliminado por el ataque de poder de forma instantánea.

## Valores de ajuste

| Clave | Valor | Notas |
| --- | --- | --- |
| `BOSS_MAX_ENERGY` | 400 | Supuesto. Con 1/4 por poder, se necesitan 4 usos. |
| `BOSS_PHASE2_THRESHOLD` | 0.5 | Aprobado. |
| `BOSS_POWER_DAMAGE_FRACTION` | 0.25 | Aprobado. |

## Casos límite

- Si el jugador usa el poder dos veces seguidas, el segundo uso DEBE descontar 1/4 de la energía total igualmente.
- Si el jugador pierde su última vida durante la pelea, DEBE ir a la pantalla de Game Over (`10-game-over`).

## Supuestos

- `BOSS_MAX_ENERGY` es una propuesta para ajustar en pruebas.

## Criterios de aceptación

- [ ] El daño del poder contra el jefe es exactamente 1/4 de su energía total.
- [ ] La fase 2 se activa una sola vez al 50%.
- [ ] Las pruebas de daño del jefe están en `src/game/`.
