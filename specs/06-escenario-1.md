# 06. Escenario 1: Casa del Espanto

**Estado:** borrador
**Depende de:** 04-enemigos, 05-jefe-final

## Objetivo

Primer escenario del MVP: una casa embrujada grande con patio, un cementerio y un vivero tenebroso, además de partes interiores de la casa.

## Zonas propuestas

| Zona | Descripción | Enemigos |
| --- | --- | --- |
| Patio y cementerio | Lápidas, tumbas abiertas, niebla. | Fantasmas, zombis |
| Vivero | Invernadero con plantas carnívoras y enredaderas. | Plantas carnívoras |
| Interior de la casa | Pasillos, escaleras y habitaciones. | Dagas voladoras, murciélagos |
| Sala del jefe | Salón grande donde aparece el jefe. | Jefe final |

## Pendiente de definir

- [ ] Orden de las zonas y cómo se pasa de una a otra.
- [ ] Largo del escenario en pantallas (scroll horizontal).
- [ ] Qué zonas tienen plataformas, escaleras o límites de profundidad.
- [ ] Objetos de fondo que bloquean o dañan.
- [ ] Si hay puntos de control al cambiar de zona.

## Requisitos

- El escenario DEBE avanzar de izquierda a derecha con scroll.
- El jugador DEBE poder moverse en profundidad dentro de los límites de cada zona.
- Las zonas DEBEN terminar con la sala del jefe.
- Los fondos DEBEN usar el estilo de `09-localizacion-y-arte`.

## Supuestos

- Un solo escenario en el MVP. Las zonas se usan para variar fondos y enemigos.

## Criterios de aceptación

- [ ] Las cuatro zonas se recorren en orden hasta el jefe.
- [ ] Cada zona usa sus enemigos según la tabla.
