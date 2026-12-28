# 10. Game Over

**Estado:** borrador
**Depende de:** 02-controles, 09-localizacion-y-arte

## Objetivo

Pantalla que aparece al perder las 3 vidas. Muestra el fin de la partida y permite reintentar o volver al inicio.

## Pantalla (`GameOverScene`)

- Título: `gameover.title` ("GAME OVER" / "FIN DEL JUEGO").
- Solo texto y opciones. Sin puntaje en el MVP.
- Dos botones: `gameover.retry` ("Reintentar") y `gameover.home` ("Volver al inicio").
- Fondo oscuro sólido. El estilo visual final se define en `09-localizacion-y-arte`.

## Requisitos

- Al perder la última vida, el juego DEBE mostrar la pantalla de Game Over antes de cualquier otra acción.
- La pantalla DEBE mostrar los dos botones en el orden: Reintentar, Volver al inicio.
- Las flechas ↑ / ↓ DEBEN cambiar el botón seleccionado y Enter DEBE confirmarlo.
- Reintentar DEBE iniciar el escenario 1 con el mismo personaje elegido.
- Al reintentar, el jugador DEBE empezar con 3 vidas, energía completa y barra de poder vacía.
- Volver al inicio DEBE llevar a la pantalla de inicio y olvidar el personaje elegido.
- Todos los textos DEBEN venir de `src/i18n/`.

## Valores de ajuste

| Clave | Valor | Notas |
| --- | --- | --- |
| `LIVES` | 3 | Mismo valor que `src/config.ts`. |

## Casos límite

- Si el jugador pulsa Enter muy rápido al entrar, la selección NO DEBE activarse sin que el botón esté visible.
- La pantalla NO DEBE aparecer mientras le quedan vidas al jugador.
- Si la última vida se pierde durante la pelea con el jefe final (`05-jefe-final`), la pantalla DEBE aparecer igualmente, sin importar la fase ni la energía del jefe. Al reintentar, el jugador vuelve al escenario 1.

## Supuestos

- "Reintentar" reinicia el escenario 1 desde el inicio, no desde la zona donde murió. `06-escenario-1` no define puntos de control, así que esta regla queda confirmada.
- La barra de poder vuelve a 0 al reintentar.

## Fuera de alcance

- Puntaje y récords.
- Continuaciones pagadas o con anuncios.
- Animación de la muerte del personaje.

## Criterios de aceptación

- [ ] Al perder las 3 vidas aparece la pantalla de Game Over.
- [ ] Reintentar reinicia el escenario 1 con el mismo personaje y 3 vidas.
- [ ] Volver al inicio lleva a la pantalla de inicio.
- [ ] Reintentar tras perder la última vida en cualquier zona del escenario 1 empieza desde el inicio del escenario, sin puntos de control (trabajo pendiente desde `06-escenario-1`).
