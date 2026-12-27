# 02. Controles

**Estado:** aprobado
**Depende de:** 00-vision

## Objetivo

Definir las acciones del jugador en teclado. Los controles táctiles se definen en un spec aparte.

## Mapa de teclas

| Acción | Tecla |
| --- | --- |
| Mover adelante / atrás | ← / → |
| Mover arriba / abajo (profundidad) | ↑ / ↓ |
| Piña | A (tecla `A`) |
| Patada | B (tecla `S`) |
| Salto | C (tecla `D`) |
| Ataque especial | A + B a la vez |
| Correr | → → o ← ← (doble toque) y luego A o B |
| Ataque de poder | Espacio |

## Requisitos

- El jugador DEBE moverse en 4 direcciones con las flechas. Arriba y abajo cambian la profundidad, no la altura.
- El jugador DEBE poder pegar con piña (A) y patada (B).
- El jugador DEBE saltar con C.
- Si el jugador salta y pulsa A o B, DEBE hacer un salto de ataque que avanza hacia la dirección pulsada.
- Si A y B se pulsan en el mismo momento, DEBE ejecutar el ataque especial del personaje.
- Si el jugador pulsa dos veces → o dos veces ←, DEBE entrar en modo correr en esa dirección. En modo correr, A o B DEBEN ejecutar un ataque de carrera. Un ataque de carrera que conecta DEBE quitar `RUN_ATTACK_DAMAGE` de energía al enemigo, más que la piña.
- En modo correr, el jugador DEBE salir de ese modo al soltar la flecha de esa dirección.
- Al ejecutar un ataque de carrera, el jugador DEBE salir del modo correr. Para volver a correr DEBE repetir el doble toque.
- En modo correr, el movimiento en la dirección de carrera DEBE usar `RUN_SPEED`. El resto del movimiento DEBE usar `PLAYER_SPEED`.
- El especial y el salto de ataque NO DEBEN quitar energía. Solo tienen hitbox. El efecto del ataque de poder se define por personaje.
- Si el jugador salta y pulsa A o B sin ninguna flecha pulsada, el salto de ataque DEBE avanzar hacia la derecha.
- La UI DEBE mostrar las teclas de la tabla en el texto de controles de la escena (`stage.controls`): A, S y D para piña, patada y salto; Espacio para el poder; y el doble toque → o ← para correr.
- Espacio DEBE disparar el ataque de poder solo cuando la barra de poder esté llena (`07-hud`).
- Si la barra no está llena, Espacio NO DEBE hacer nada.

## Valores de ajuste

| Clave | Valor | Notas |
| --- | --- | --- |
| `DOUBLE_TAP_MS` | 250 | Ventana para detectar doble toque. Supuesto. |
| `SIMULTANEOUS_MS` | 60 | Margen para A + B simultáneos. Supuesto. |
| `RUN_ATTACK_DAMAGE` | 15 | Daño del ataque de carrera. Supuesto. Mayor que `PUNCH_DAMAGE` (10). |

## Casos límite

- Mantener A o B no DEBE repetir el ataque automáticamente.
- Pulsar A + B durante un ataque normal NO DEBE cancelar la animación en curso.

## Fuera de alcance

- Controles táctiles.
- Configuración de teclas por el usuario.
- Mando de consola.

## Criterios de aceptación

- [x] Cada acción de la tabla funciona con la tecla indicada.
- [x] Las pruebas de la detección de doble toque y de A + B pasan con valores inyectados.
- [x] Implementar un sprite diferente por cada accion/boton para poder identificar visualmente que funciona (puede ser un color o otra forma)
