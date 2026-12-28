# 04. Enemigos

**Estado:** implementado
**Depende de:** 02-controles, 03-personajes

## Objetivo

Definir los enemigos del primer escenario, acordes a la casa embrujada, el cementerio y el vivero. Cada enemigo tiene un comportamiento propio, un valor de energía, daño y velocidad, y se combate con las acciones base de `02-controles`.

## Enemigos del MVP

| Enemigo | Escenario | Comportamiento |
| --- | --- | --- |
| Fantasma | Casa, cementerio | Flota hacia el jugador y atraviesa obstáculos. |
| Planta carnívora | Vivero | Estática. Ataca solo cuando el jugador entra en su alcance. |
| Daga voladora | Casa | Aparece en un X aleatorio y cae en línea recta por el eje Y (profundidad) desde ese X. Puede esquivarse con salto. |
| Zombi | Cementerio | Persigue al jugador a velocidad lenta. Si lo atrapa, drena energía hasta que se libere. |
| Murciélago | Casa | Cruza en horizontal (eje X) de un extremo a otro, subiendo y bajando. Entra desde un X aleatorio y su posición Y inicial también es aleatoria. Hace daño por contacto. |

## Valores de ajuste

| Clave | Valor | Notas |
| --- | --- | --- |
| `FANTASMA_MAX_ENERGY` | 30 | Aprobado. |
| `FANTASMA_DAMAGE` | 5 | Aprobado. Daño por contacto. |
| `FANTASMA_SPEED` | 70 | Aprobado. Píxeles por segundo. |
| `PLANTA_MAX_ENERGY` | 40 | Aprobado. |
| `PLANTA_DAMAGE` | 10 | Aprobado. Daño por ataque. |
| `PLANTA_SPEED` | 0 | Aprobado. Estática. |
| `PLANTA_ATTACK_RANGE_X` | 80 | Aprobado por el usuario. Alcance horizontal en píxeles. |
| `PLANTA_ATTACK_RANGE_Y` | 16 | Propuesta. Igual que `ATTACK_RANGE_Y`. |
| `PLANTA_ATTACK_INTERVAL_MS` | 2000 | Propuesta. Mismo ritmo que `ENEMY_ATTACK_INTERVAL_MS`. |
| `BAT_BOB_AMPLITUDE_PX` | 30 | Propuesta. Amplitud de la subida y bajada del Murciélago. |
| `BAT_BOB_PERIOD_MS` | 1200 | Propuesta. Duración de un ciclo completo de subida y bajada. |
| `HURT_DURATION_MS` | 200 | Propuesta. Duración de la animación `hurt`. |
| `DAGA_MAX_ENERGY` | 10 | Aprobado. Un golpe básico la destruye. |
| `DAGA_DAMAGE` | 10 | Aprobado. |
| `DAGA_SPEED` | 180 | Aprobado. Píxeles por segundo, eje Y. |
| `DAGA_THROW_INTERVAL_MS` | 2000 | Aprobado. |
| `ZOMBI_MAX_ENERGY` | 50 | Aprobado. |
| `ZOMBI_DRAIN_PER_SECOND` | 2 | Aprobado. Energía que drena al jugador mientras lo sujeta. |
| `ZOMBI_SPEED` | 50 | Aprobado. Píxeles por segundo. |
| `ZOMBI_BREAKFREE_HITS` | 3 | Aprobado. Golpes A/S seguidos para soltarse. |
| `ZOMBI_BREAKFREE_WINDOW_MS` | 1500 | Supuesto. Ventana de tiempo entre golpes; si se supera, el contador se reinicia. |
| `MURCIELAGO_MAX_ENERGY` | 20 | Aprobado. |
| `MURCIELAGO_DAMAGE` | 5 | Aprobado. Daño por contacto. |
| `MURCIELAGO_SPEED` | 120 | Aprobado. Píxeles por segundo en horizontal. |
| `ENEMY_LIFE_PICKUP_CHANCE` | 0.2 | Aprobado. 1 de cada 5 enemigos normales suelta vida al morir. |
| `ENEMY_LIFE_PICKUP_HEAL` | 20 | Aprobado. Energía que recupera el objeto de vida. |
| `WAVES_PER_ZONE` | 3 | Aprobado. |
| `ENEMIES_PER_WAVE` | 3 | Aprobado. |

## Requisitos

- Cada enemigo DEBE tener energía, daño y velocidad definidos en `src/config.ts`.
- Los enemigos normales DEBEN ser eliminados por el ataque de poder de cualquier personaje.
- El enemigo DEBE reaccionar al golpe con la animación `hurt`.
- El Fantasma DEBE perseguir al jugador en 2D y atravesar obstáculos sin detenerse.
- La Planta carnívora NO DEBE moverse. DEBE atacar solo cuando el jugador está dentro de `PLANTA_ATTACK_RANGE_X` horizontal y `PLANTA_ATTACK_RANGE_Y` vertical, con un ataque cada `PLANTA_ATTACK_INTERVAL_MS` mientras el jugador esté en alcance.
- El Murciélago DEBE subir y bajar con amplitud `BAT_BOB_AMPLITUDE_PX` y periodo `BAT_BOB_PERIOD_MS` mientras cruza.
- Al recibir un golpe, el enemigo DEBE mostrar `hurt` durante `HURT_DURATION_MS`.
- La Daga voladora DEBE aparecer en un X aleatorio y lanzarse por el eje Y desde ese X cada `DAGA_THROW_INTERVAL_MS`.
- La Daga voladora DEBE poder esquivarse con salto (`02-controles`) sin recibir daño.
- El Zombi DEBE perseguir al jugador a `ZOMBI_SPEED`. Al sujetarlo, DEBE drenar `ZOMBI_DRAIN_PER_SECOND` de energía por segundo.
- Mientras sujeta al jugador, el Zombi DEBE soltarlo cuando el jugador pulse A o S `ZOMBI_BREAKFREE_HITS` veces seguidas dentro de `ZOMBI_BREAKFREE_WINDOW_MS` entre golpes.
- El Murciélago DEBE aparecer en un X aleatorio de un extremo de la pantalla y cruzar en horizontal hasta el otro extremo, subiendo y bajando. Su posición Y inicial DEBE ser aleatoria.
- El Murciélago DEBE hacer daño solo por contacto con el jugador. Si no lo toca, sale sin efecto.
- Al morir, un enemigo normal DEBE soltar un objeto de vida con probabilidad `ENEMY_LIFE_PICKUP_CHANCE`. Al recogerlo, el jugador DEBE recuperar `ENEMY_LIFE_PICKUP_HEAL` de energía sin superar su máximo.
- Cada zona DEBE tener `WAVES_PER_ZONE` oleadas de `ENEMIES_PER_WAVE` enemigos.
- Los enemigos NO DEBEN tener powerups pasivos. Los powerups pasivos siguen siendo solo de los personajes (`03-personajes`).

## Textos visibles

- Ninguno en este spec. Los nombres de los enemigos no se muestran en pantalla en el MVP.

## Casos límite

- Si el jugador es sujetado por el Zombi y llega a 0 de energía, la escena DEBE ir a Game Over sin dejar drenaje pendiente.
- Si el jugador recibe daño de varios enemigos en el mismo instante, cada daño DEBE aplicarse una sola vez por golpe.
- El objeto de vida NO DEBE superar la energía máxima del jugador.
- Un enemigo eliminado NO DEBE volver a atacar ni soltar otro objeto.

## Fuera de alcance

- Powerups pasivos sueltos por enemigos.
- Animaciones de `ko` con efectos especiales más allá del sprite base.
- Ataques de la Planta carnívora fuera de su alcance definido.
- Enemigos de la sala del jefe (`05-jefe-final`).

## Supuestos

- Velocidades en píxeles por segundo, con la misma escala que `PLAYER_SPEED` de `01-mvp` (160).
- Animaciones por enemigo, según lo que usa cada uno: Planta carnívora `idle`, `attack`, `hurt`, `ko`. Fantasma, Zombi y Murciélago `idle`, `walk`, `attack`, `hurt`, `ko`. Daga voladora `idle`, `attack` (lanzamiento), `hurt`, `ko`. La Daga no tiene `walk` porque no se desplaza por sí sola. Confirmar en la revisión de arte.
- `ZOMBI_BREAKFREE_WINDOW_MS` y los valores de la Planta, del Murciélago y de `hurt` son propuestas para ajustar en pruebas.
- Los valores de energía, daño y velocidad son orientativos hasta la prueba en juego.

## Criterios de aceptación

- [x] Todos los enemigos del MVP están aprobados con sus valores.
- [x] Cada enemigo tiene su comportamiento probado en `src/game/`.
- [x] Las pruebas del Zombi cubren el drenaje y la liberación con 3 golpes en la ventana.
- [x] Las pruebas de la Daga cubren la caída en el eje Y desde un X aleatorio y el esquive con salto.
- [x] Las pruebas del Murciélago cubren el cruce horizontal y el daño solo por contacto.
- [x] Las pruebas de drops cubren la probabilidad de 1 de cada 5 y la vida sin superar el máximo.
