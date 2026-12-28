# 12. Escenario 1: pendientes de integración

**Estado:** borrador
**Depende de:** 04-enemigos, 06-escenario-1, 09-localizacion-y-arte, 10-game-over, 11-jefe-escena

## Objetivo

Cerrar lo que `06-escenario-1` dejó fuera: la entrada al jefe, las vidas y el reintento, el comportamiento de los enemigos en escena y el arte de los fondos. Se separó para que `06` pueda cerrarse con las zonas, las oleadas y el scroll ya implementados.

## Valores de ajuste

| Clave | Valor | Notas |
| --- | --- | --- |
| `BOSS_ENTRY_FADE_MS` | 1000 | Duración del fade de entrada del jefe. Movido desde `06-escenario-1`. |

## Requisitos

- Al entrar en la sala del jefe, el jefe DEBE aparecer con un fade de entrada de `BOSS_ENTRY_FADE_MS`, por ser un fantasma. La pelea empieza cuando el fade termina (`11-jefe-escena`).
- Al perder la última vida, el escenario DEBE mostrar la pantalla de Game Over (`10-game-over`).
- Reintentar DEBE iniciar el escenario 1 desde el inicio, sin puntos de control (`06-escenario-1`).
- Los enemigos DEBEN comportarse en escena según `04-enemigos`: movimiento, ataques y alcance de cada tipo.
- Los enemigos DEBEN quitar energía al jugador según `04-enemigos`, y la barra de energía DEBE reflejarlo.
- El ataque de poder DEBE eliminar a los enemigos normales según `04-enemigos`.
- Los fondos DEBEN usar el estilo de arte aprobado en `09-localizacion-y-arte`.

## Textos visibles (i18n)

Ninguno nuevo en este spec. Los textos de Game Over vienen de `10-game-over`.

## Casos límite

- Si la última vida se pierde durante una oleada, Game Over DEBE aparecer igualmente y las oleadas NO DEBEN seguir.

## Fuera de alcance

- Mecánicas de ataque del jefe y pantalla de victoria (`11-jefe-escena`).
- Puntaje y récords (`10-game-over`).

## Supuestos

- Ninguno todavía. Se definen al aprobar este spec.

## Criterios de aceptación

- [ ] Al entrar en la sala del jefe, el jefe aparece con fade de `BOSS_ENTRY_FADE_MS` y la pelea empieza al terminar.
- [ ] Al perder la última vida aparece Game Over.
- [ ] Reintentar reinicia el escenario 1 desde el inicio, sin puntos de control.
- [ ] Cada tipo de enemigo se comporta según `04-enemigos` en escena.
- [ ] Los enemigos quitan energía al jugador según `04-enemigos`.
- [ ] El poder elimina a los enemigos normales.
- [ ] Los fondos usan el estilo de arte aprobado.
