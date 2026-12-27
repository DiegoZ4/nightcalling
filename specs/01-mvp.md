# 01. Esqueleto jugable (MVP técnico)

**Estado:** implementado
**Depende de:** (ninguno)

## Objetivo

Probar en navegador el ciclo básico de un beat 'em up: moverse en 2D con profundidad, pegar a un enemigo, recibir daño y ver la energía. Es la base sobre la que se apoyan los demás specs. No incluye contenido final.

## Requisitos

- El juego DEBE arrancar en una escena de prueba (`StageScene`) con un fondo plano y el suelo marcado.
- El jugador DEBE moverse con ← / → en horizontal y con ↑ / ↓ en profundidad. Ninguna de estas teclas DEBE cambiar la altura.
- El jugador DEBE poder pegar con la tecla A y patear con la tecla S. Cada golpe DEBE durar un tiempo corto y no repetirse mientras la tecla esté presionada.
- Un enemigo de prueba DEBE aparecer a la derecha del jugador.
- Cada golpe que conecta con el enemigo DEBE quitarle 10 de energía. Un ataque de carrera que conecta DEBE quitarle 15. Al llegar a 0, el enemigo DEBE desaparecer.
- El enemigo DEBE acercarse al jugador y atacarlo cada 2 segundos, quitándole 5 de energía por golpe.
- El jugador DEBE tener una barra de energía de 100 visible en pantalla.
- Al llegar la energía del jugador a 0, la escena DEBE reiniciarse con energía completa y el enemigo de nuevo en pantalla.
- Los valores de daño, energía, velocidad y tiempos DEBEN estar en `src/config.ts`.
- Los textos visibles DEBEN estar en `src/i18n/es.ts`.

## Valores de ajuste

| Clave | Valor | Notas |
| --- | --- | --- |
| `PLAYER_MAX_ENERGY` | 100 | |
| `ENEMY_MAX_ENERGY` | 30 | |
| `PUNCH_DAMAGE` | 10 | |
| `KICK_DAMAGE` | 10 | |
| `ENEMY_HIT_DAMAGE` | 5 | |
| `ENEMY_ATTACK_INTERVAL_MS` | 2000 | |
| `PLAYER_SPEED` | 160 | Píxeles por segundo. |
| `ATTACK_DURATION_MS` | 300 | |

## Casos límite

- Pulsar A y S a la vez NO DEBE disparar dos golpes en el mismo instante.
- El enemigo NO DEBE recibir daño después de haber desaparecido.
- Si el jugador llega a 0 durante un ataque del enemigo, el reinicio NO DEBE dejar el ataque pendiente.

## Fuera de alcance

- Personajes, powerups, enemigos finales, jefes, menús, vidas, barra de poder, localización completa y controles táctiles.
- Arte final: se usan figuras primitivas de placeholder.
- Multijugador, backend y móvil.

## Criterios de aceptación

- [x] El jugador se mueve en 4 direcciones y no cambia de altura.
- [x] A y S producen golpes que descuentan la energía del enemigo.
- [x] El enemigo ataca cada 2 segundos y resta energía al jugador.
- [x] Al llegar la energía del jugador a 0, la escena se reinicia.
- [x] `npm run typecheck`, `npm test` y `npm run build` pasan.
- [x] Este spec no referencia ningún otro spec.
