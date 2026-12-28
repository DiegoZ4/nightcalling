# 11. Jefe: ataques y escena

**Estado:** borrador
**Depende de:** 05-jefe-final, 07-hud, 10-game-over

## Objetivo

Llevar al juego la pelea contra el jefe final: sus ataques, su barra de energía en el HUD, la fase 2 y la pantalla de victoria. La lógica de daño y fases ya está en `05-jefe-final` (`src/game/boss.ts`).

## Requisitos

- El jefe DEBE alternar sus ataques al azar: embestida, golpe de suelo y ectoplasma.
- Entre un ataque y el siguiente, el jefe DEBE esperar `BOSS_ATTACK_PAUSE_MS`.
- La embestida DEBE cargar en línea recta contra el jugador. Causa daño si lo alcanza en su franja, salvo que esté saltando.
- El golpe de suelo DEBE generar una onda de choque. Causa daño al jugador solo si está en el suelo cuando la onda lo alcanza; saltando lo evita.
- El ectoplasma DEBE lanzar tres bolas en tres direcciones. Cada bola causa daño al tocar al jugador.
- Cada golpe del jefe al jugador DEBE restar la energía de su ataque: embestida `BOSS_HIT_DAMAGE_CHARGE`, golpe de suelo `BOSS_HIT_DAMAGE_SHOCKWAVE`, ectoplasma `BOSS_HIT_DAMAGE_ECTOPLASM` por bola que impacte.
- En fase 2, la pausa entre ataques DEBE ser `BOSS_ATTACK_PAUSE_MS * BOSS_PHASE2_PAUSE_MULT`.
- En fase 2, el jefe DEBE combinar dos ataques seguidos sin pausa entre ellos.
- La barra de energía del jefe DEBE mostrarse en el HUD (`07-hud`) solo durante la pelea y bajar cada vez que el poder del jugador la golpea.
- Al llegar la energía del jefe a 0, DEBE mostrarse la pantalla de victoria.
- La pantalla de victoria DEBE mostrar el título y un botón para volver al inicio. Los textos DEBEN venir de `src/i18n/`.
- Al perder la última vida durante la pelea, DEBE mostrarse la pantalla de Game Over (`10-game-over`).

## Valores de ajuste

| Clave | Valor | Notas |
| --- | --- | --- |
| `BOSS_ATTACK_PAUSE_MS` | 2000 | Supuesto. Pausa entre ataques en fase 1. |
| `BOSS_PHASE2_PAUSE_MULT` | 0.7 | Supuesto. Reduce la pausa un 30% en fase 2. |
| `BOSS_CHARGE_SPEED` | 240 | Supuesto. Velocidad de la embestida (px/s). |
| `BOSS_ECTOPLASM_SPEED` | 160 | Supuesto. Velocidad de las bolas (px/s). |
| `BOSS_HIT_DAMAGE_CHARGE` | 20 | Supuesto. Daño de la embestida. |
| `BOSS_HIT_DAMAGE_SHOCKWAVE` | 15 | Supuesto. Daño de la onda de choque. |
| `BOSS_HIT_DAMAGE_ECTOPLASM` | 10 | Supuesto. Daño por bola de ectoplasma. |

## Textos (i18n)

| Clave sugerida | Texto ES | Texto EN |
| --- | --- | --- |
| `boss.name` | El Espectro Culturista | The Muscle Specter |
| `victory.title` | ¡VICTORIA! | VICTORY! |
| `victory.home` | Volver al inicio | Back to title |

## Casos límite

- Si el jugador pierde su última vida en el mismo instante en que el jefe llega a 0, se considera derrota: va a Game Over.
- Si el jugador usa el poder mientras el jefe está en una embestida, el poder se aplica igualmente.
- Si la energía del jefe baja a 0 durante una embestida, la embestida se detiene y se muestra la victoria.

## Fuera de alcance

- Animaciones finales del jefe y su sprite (`09-localizacion-y-arte`).
- Puntaje y récords.
- Pantalla de victoria con estadísticas.

## Supuestos

- Los valores de ajuste son propuestas para ajustar en pruebas.
- Trabajo pendiente desde `06-escenario-1`: el jefe aparece con un fade de entrada, por ser un fantasma. La pelea empieza al terminar el fade. Definir la duración del fade en la tabla de valores.
- La pelea empieza al entrar el jefe; la forma de entrar depende de `06-escenario-1`, que aún no está aprobado.

## Criterios de aceptación

- [ ] El jefe elige ataques al azar con una pausa entre ataques.
- [ ] La embestida, el golpe de suelo y el ectoplasma causan el daño de su valor de ajuste.
- [ ] En fase 2 la pausa baja y se combinan dos ataques seguidos.
- [ ] La barra del jefe aparece en el HUD solo durante la pelea y baja con cada uso del poder.
- [ ] Al llegar a 0 de energía aparece la pantalla de victoria.
- [ ] Perder la última vida durante la pelea lleva a Game Over.
- [ ] La lógica de ataques está en `src/game/` con pruebas de Vitest.
