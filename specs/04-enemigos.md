# 04. Enemigos

**Estado:** borrador
**Depende de:** (ninguno)

## Objetivo

Definir los enemigos del primer escenario, acordes a la casa embrujada, el cementerio y el vivero.

## Enemigos propuestos

| Enemigo | Escenario | Comportamiento propuesto |
| --- | --- | --- |
| Fantasma | Casa, cementerio | Flota hacia el jugador y atraviesa obstáculos. |
| Planta carnívora | Vivero | Estática; ataca cuando el jugador entra en su alcance. |
| Daga voladora | Casa | Lanzada desde lejos en línea recta; puede bloquearse con salto. |
| Zombi | Cementerio | Camina lento y embiste. Por definir. |
| Murciélago | Casa | Por definir. |

## Pendiente de definir

- [ ] Lista final de enemigos del MVP (la propuesta es orientativa).
- [ ] Energía, daño y velocidad por enemigo.
- [ ] Cuántos enemigos por oleada y cuántas oleadas por zona.
- [ ] Qué powerup pasivo (si alguno) suelta cada enemigo.
- [ ] Animaciones necesarias: `idle`, `walk`, `attack`, `hurt`, `ko`.

## Requisitos

- Cada enemigo DEBE tener energía, daño y velocidad definidos en `src/config.ts`.
- Los enemigos normales DEBEN ser eliminados por el ataque de poder de cualquier personaje.
- El enemigo DEBE reaccionar al golpe con la animación `hurt`.

## Supuestos

- Los enemigos del MVP serán los de la tabla de arriba hasta que el usuario confirme la lista.

## Criterios de aceptación

- [ ] Todos los enemigos del MVP están aprobados con sus valores.
- [ ] Cada enemigo tiene su comportamiento probado en `src/game/`.
