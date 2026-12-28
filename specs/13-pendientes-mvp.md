# 13. Pendientes del MVP

**Estado:** borrador
**Depende de:** 00-vision, 01-mvp

## Objetivo

Registrar en un único lugar lo que falta para dar el MVP por terminado, con el spec que define cada pendiente. Este spec no añade requisitos de juego: solo enlaza. Cada pendiente se cierra en su spec de origen.

## Pendientes

| Pendiente | Spec de origen | Estado del spec de origen |
| --- | --- | --- |
| Los enemigos del escenario 1 quitan energía al jugador. Hoy no lo hacen, así que el game over no se puede probar en juego. | `12-escenario-1-pendientes` | borrador |
| El ataque de poder elimina a los enemigos normales en el escenario 1. | `12-escenario-1-pendientes` | borrador |
| El jefe aparece con fade de entrada y la pelea empieza al terminar. | `12-escenario-1-pendientes`, `11-jefe-escena` | borrador |
| Reintentar reinicia el escenario 1 desde el inicio, con 3 vidas. | `10-game-over`, `12-escenario-1-pendientes` | borrador |
| Pantalla de Game Over (`GameOverScene`). Hoy el evento `game-over` no lo escucha nadie. | `10-game-over` | borrador |
| La barra de energía del jefe del HUD se activa durante la pelea. Hoy no hay jefe en escena. | `11-jefe-escena`, `07-hud` | borrador / implementado |
| Comportamiento y arte de los menús (inicio y selección de personaje). | `08-menus` | borrador |
| Paleta, resolución y arte de fondos aprobado por el usuario. | `09-localizacion-y-arte` | borrador |
| Revisar si `02-controles` está cubierto por el código actual y cerrarlo. | `02-controles` | aprobado |
| Traducción de `zone.*` al inglés, cuando haya versión EN. | `06-escenario-1` | implementado |

## Supuestos a revisar

- Usar el poder vacía la barra de poder. Lo supuso `07-hud` y ningún spec lo confirma.
- `src/scenes/StageScene.ts` es una escena de pruebas con su propia lógica de energía. Decidir si se elimina o se alinea con `07-hud`.

## Criterios de aceptación

- [ ] Cada pendiente de la tabla tiene su spec de origen en estado `implementado`.
- [ ] Los supuestos a revisar están confirmados o eliminados.
- [ ] No queda ningún pendiente sin spec asociado.
