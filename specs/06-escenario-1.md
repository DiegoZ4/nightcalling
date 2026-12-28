# 06. Escenario 1: Casa del Espanto

**Estado:** implementado
**Depende de:** 02-controles, 04-enemigos, 05-jefe-final, 07-hud

## Objetivo

Primer escenario del MVP: una casa embrujada grande con patio, un cementerio y un vivero tenebroso, además de partes interiores de la casa. El jugador avanza de izquierda a derecha por una secuencia de zonas hasta la sala del jefe.

## Secuencia de zonas

El escenario se recorre en este orden. El Interior aparece dos veces.

| Tramo | Zona | Descripción | Enemigos | Color de placeholder |
| --- | --- | --- | --- | --- |
| 1 | Interior de la casa | Pasillos, escaleras y habitaciones. | Dagas voladoras, murciélagos | Rosa pastel `#F4C7C3` |
| 2 | Patio y cementerio | Lápidas, tumbas abiertas, niebla. | Fantasmas, zombis | Azul pastel `#C9D7E8` |
| 3 | Interior de la casa | Pasillos, escaleras y habitaciones. | Dagas voladoras, murciélagos | Rosa pastel `#F4C7C3` |
| 4 | Vivero | Invernadero con plantas carnívoras y enredaderas. | Plantas carnívoras | Verde pastel `#CDEAC0` |
| 5 | Interior de la casa | Pasillos, escaleras y habitaciones. | Dagas voladoras, murciélagos | Rosa pastel `#F4C7C3` |
| 6 | Sala del jefe | Salón grande donde aparece el jefe. | Jefe final | Morado pastel `#D9C8E8` |

Los colores de placeholder son provisionales. Sirven para distinguir cada zona en las pruebas hasta que haya arte final.

## Valores de ajuste

| Clave | Valor | Notas |
| --- | --- | --- |
| `ZONE_SCREENS` | 1.5 | Largo de cada zona de recorrido en pantallas de scroll (1200 px). Reducido al 50% en la revisión (antes 3). |
| `BOSS_ROOM_SCREENS` | 1 | Largo de la sala del jefe en pantallas. Elegido en revisión. |
| `ZONE_DEPTH_MIN_PCT` | 0.40 | Límite superior (más lejano) de la profundidad (Y) como fracción de la altura de pantalla. Con `GAME_HEIGHT` = 450, equivale a Y = 180. Elegido en revisión. |
| `ZONE_DEPTH_MAX_PCT` | 0.90 | Límite inferior (más cercano) de la profundidad (Y) como fracción de la altura de pantalla. Con `GAME_HEIGHT` = 450, equivale a Y = 405. Elegido en revisión. |
| `WAVE_START_SCROLL_PX` | 200 | Distancia desde el inicio del tramo hasta la oleada 1. Reducido al 50% en la revisión (antes 400). |
| `WAVE_SPACING_PX` | 400 | Scroll entre una oleada y la siguiente. Reducido al 50% en la revisión (antes 800). |
| `WAVE_END_MARGIN_PX` | 200 | Ningún disparo de oleada ocurre a menos de esta distancia del final del tramo. Propuesta sin confirmar. |
| `WAVES_PER_ZONE` | 3 | Viene de `04-enemigos`. Oleadas que hay que completar en cada visita a una zona con enemigos. |

## Requisitos

- El escenario DEBE avanzar de izquierda a derecha con scroll horizontal.
- El escenario DEBE recorrer los tramos de la secuencia en el orden indicado. Cada tramo de recorrido DEBE durar `ZONE_SCREENS` pantallas, y la sala del jefe DEBE durar `BOSS_ROOM_SCREENS` pantallas.
- El paso de una zona a la siguiente DEBE requerir completar las `WAVES_PER_ZONE` oleadas de la zona actual.
- Cada visita a una zona con enemigos (Interior, Patio y cementerio, Vivero) DEBE tener sus propias `WAVES_PER_ZONE` oleadas. Las oleadas de una visita no se repiten en la siguiente.
- Cada oleada DEBE generar `ENEMIES_PER_WAVE` enemigos de los tipos que la tabla asigna al tramo.
- Al empezar una oleada, la cámara DEBE bloquearse en la pantalla que el jugador ve en ese momento, sin moverla. Mientras la oleada dure, la cámara NO DEBE seguir al jugador fuera de esa pantalla.
- Al cambiar de tramo, el scroll DEBE seguir sin saltos. La cámara NO DEBE recolocarse al inicio del tramo nuevo.
- Los enemigos y el jugador DEBEN quedar dentro del tramo actual, aunque la pantalla bloqueada incluya parte del tramo anterior.
- Los enemigos de una oleada DEBEN aparecer en cualquier X de la pantalla bloqueada. El jugador DEBE poder moverse y pelear en todo el ancho de esa pantalla.
- Al derrotar la última oleada de la visita, la cámara DEBE desbloquearse y seguir al jugador.
- Cada visita a un tramo con enemigos DEBE seguir este orden: scroll corto, oleada 1, scroll, oleada 2, scroll, oleada 3, scroll hasta el final del tramo.
- La oleada 1 DEBE empezar cuando el jugador llega a `WAVE_START_SCROLL_PX` desde el inicio del tramo.
- Cada oleada siguiente DEBE empezar cuando el jugador avanza `WAVE_SPACING_PX` desde el punto donde se derrotó la oleada anterior. El avance dentro de la pantalla bloqueada cuenta para esa distancia.
- Al empezar el escenario, el jugador DEBE aparecer en x = 16 y no DEBE disparar ninguna oleada antes de avanzar `WAVE_START_SCROLL_PX`.
- Ninguna oleada DEBE dispararse más allá de `ZONE_SCREENS * GAME_WIDTH - WAVE_END_MARGIN_PX` desde el inicio del tramo.
- Durante una oleada, el jugador NO DEBE avanzar más allá de ese mismo punto.
- Entre oleadas, el scroll DEBE quedar libre. El jugador NO DEBE avanzar más allá de la pantalla bloqueada mientras la oleada esté activa.
- Al derrotar la última oleada, la cámara y el jugador NO DEBEN desplazarse. La cámara solo DEBE moverse cuando el jugador avanza hacia el borde de la pantalla.
- El escenario DEBE mostrar la barra de energía del jugador, según `07-hud`.
- El jugador DEBE poder moverse en profundidad dentro de los límites de cada zona. Cada zona DEBE usar la franja de profundidad entre `ZONE_DEPTH_MIN_PCT` y `ZONE_DEPTH_MAX_PCT` de la altura de pantalla. Esta franja reemplaza al suelo de `01-mvp` en el escenario 1.
- El escenario NO DEBE tener plataformas ni escaleras.
- Los objetos de fondo (lápidas, muebles, plantas, enredaderas) DEBEN ser solo decorativos. NO DEBEN bloquear ni dañar al jugador.
- El escenario NO DEBE tener puntos de control.
- Al completar las oleadas del último tramo de Interior, el scroll DEBE continuar hacia la sala del jefe. No hay puerta ni transición aparte.
- Las zonas DEBEN terminar con la sala del jefe.
- Cada zona DEBE mostrar su color de placeholder y su nombre de zona para distinguirse en las pruebas.
- Cada zona DEBE tener un color de placeholder distinto del de las demás zonas. Las dos visitas al Interior comparten el mismo color.

## Textos visibles (i18n)

Son textos de placeholder para pruebas. No se usan en el juego final.

| Clave | Texto ES | Texto EN |
| --- | --- | --- |
| `zone.interior` | Interior de la casa | (pendiente) |
| `zone.patio` | Patio y cementerio | (pendiente) |
| `zone.vivero` | Vivero | (pendiente) |
| `zone.boss` | Sala del jefe | (pendiente) |

## Casos límite

- Si el jugador sale del rango de profundidad de una zona, NO DEBE poder seguir moviéndose fuera de él.
- Si el jugador llega al final de una zona antes de completar sus oleadas, el scroll NO DEBE avanzar hasta completarlas.
- Un enemigo eliminado en una oleada NO DEBE contar para otra visita a la misma zona.

## Fuera de alcance

- Plataformas, escaleras y saltos entre niveles de altura.
- Objetos de fondo que bloqueen o dañen.
- Puntos de control entre zonas.
- Arte final de fondos y colores definitivos por zona.
- Enemigos y mecánicas de la pelea contra el jefe.
- Entrada al jefe con fade, vidas, Game Over y reintento.
- Comportamiento de los enemigos en escena, su daño al jugador y el efecto del poder sobre ellos.
- Arte final de los fondos.
- Más de un escenario en el MVP.

## Pendiente de definir

- [ ] Traducción de los textos `zone.*` al inglés. Solo si se usan en el juego final.

## Supuestos

- Un solo escenario en el MVP. Las zonas se usan para variar fondos y enemigos.
- Los colores pastel de placeholder los eligió el agente. Se pueden cambiar en la revisión de arte.
- El orden de scroll y oleadas (scroll corto, oleada, scroll, oleada, scroll, oleada, scroll) es la secuencia que se decidió en la revisión. Los valores `WAVE_START_SCROLL_PX` y `WAVE_SPACING_PX` son propuestas sin confirmar.
- La pantalla bloqueada es la que se ve al empezar la oleada, sin ajustarla al tramo. Propuesta sin confirmar.
- El scroll final del tramo queda derivado: `ZONE_SCREENS * GAME_WIDTH` menos la posición de la última oleada. Con los valores actuales son 200 px.
- El jugador empieza al inicio del escenario, en x = 16 (la mitad de su ancho). Así el scroll corto hasta la oleada 1 es de 184 px. El spec solo decía «comienzo».
- El disparo de una oleada se limita a `ZONE_SCREENS * GAME_WIDTH - WAVE_END_MARGIN_PX` desde el inicio del tramo, para dejar scroll después de la última oleada. Propuesta sin confirmar.
- El tipo de cada enemigo de una oleada se elige al azar entre los que la tabla asigna al tramo. Propuesta sin confirmar.
- La franja de profundidad del escenario 1 usa Y = 180 a 405 px. Los valores `FLOOR_TOP_Y` y `FLOOR_BOTTOM_Y` de `01-mvp` (240 y 420) no aplican en este escenario.

## Criterios de aceptación

- [ ] Los seis tramos se recorren en orden hasta el jefe.
- [ ] Cada zona usa sus enemigos según la tabla.
- [ ] Cada visita a una zona con enemigos tiene sus propias oleadas.
- [ ] No se puede avanzar a la siguiente zona sin completar las oleadas de la actual.
- [ ] Cada oleada genera `ENEMIES_PER_WAVE` enemigos en cualquier X de la pantalla bloqueada.
- [ ] Durante una oleada la cámara queda bloqueada en la pantalla actual y el jugador se mueve y pelea en todo su ancho.
- [ ] Al terminar la última oleada de la visita, la cámara vuelve a seguir al jugador.
- [ ] Al pasar de un tramo a otro, el scroll sigue sin saltos.
- [ ] Cada visita sigue el orden scroll corto, oleada 1, scroll, oleada 2, scroll, oleada 3, scroll.
- [ ] La oleada 1 empieza al llegar a `WAVE_START_SCROLL_PX` desde el inicio del tramo.
- [ ] Cada oleada siguiente empieza tras avanzar `WAVE_SPACING_PX` desde el punto donde se derrotó la anterior, y no antes.
- [ ] Entre oleadas el jugador puede avanzar en el scroll.
- [ ] Al derrotar la última oleada, la cámara y el jugador no se mueven.
- [ ] La barra de energía del jugador aparece en el escenario.
- [ ] Los objetos de fondo no bloquean ni dañan al jugador.
- [ ] Cada zona muestra su color pastel distinto y su nombre desde `src/i18n/`.
