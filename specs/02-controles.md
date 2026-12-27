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
| Piña | A (tecla `J`) |
| Patada | B (tecla `K`) |
| Salto | C (tecla `L`) |
| Ataque especial | A + B a la vez |
| Correr | → → (doble toque) y luego A o B |
| Ataque de poder | Espacio |

## Requisitos

- El jugador DEBE moverse en 4 direcciones con las flechas. Arriba y abajo cambian la profundidad, no la altura.
- El jugador DEBE poder pegar con piña (A) y patada (B).
- El jugador DEBE saltar con C.
- Si el jugador salta y pulsa A o B, DEBE hacer un salto de ataque que avanza hacia la dirección pulsada.
- Si A y B se pulsan en el mismo momento, DEBE ejecutar el ataque especial del personaje.
- Si el jugador pulsa dos veces →, DEBE entrar en modo correr. En modo correr, A o B DEBEN ejecutar un ataque de carrera.
- Espacio DEBE disparar el ataque de poder solo cuando la barra de poder esté llena (`07-hud`).
- Si la barra no está llena, Espacio NO DEBE hacer nada.

## Valores de ajuste

| Clave | Valor | Notas |
| --- | --- | --- |
| `DOUBLE_TAP_MS` | 250 | Ventana para detectar doble toque. Supuesto. |
| `SIMULTANEOUS_MS` | 60 | Margen para A + B simultáneos. Supuesto. |

## Casos límite

- Mantener A o B no DEBE repetir el ataque automáticamente.
- Pulsar A + B durante un ataque normal NO DEBE cancelar la animación en curso.

## Fuera de alcance

- Controles táctiles.
- Configuración de teclas por el usuario.
- Mando de consola.

## Criterios de aceptación

- [ ] Cada acción de la tabla funciona con la tecla indicada.
- [ ] Las pruebas de la detección de doble toque y de A + B pasan con valores inyectados.
