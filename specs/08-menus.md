# 08. Menús

**Estado:** borrador
**Depende de:** 03-personajes, 09-localizacion-y-arte, 10-game-over

## Objetivo

Definir las pantallas fuera de la partida: inicio y selección de personaje.

## Pantallas

### Inicio (`StartScene`)

- Título del juego y fondo de terror.
- Botón de jugar (`menu.play`).
- Selector de idioma (ES / EN). Por defecto ES.

### Selección de personaje (`CharacterSelectScene`)

- Los cuatro personajes en fila con su nombre y su powerup.
- Selección con flechas y confirmación con Enter.
- Una vez elegido, pasa al escenario 1.

## Pendiente de definir

- [ ] Diseño visual de cada pantalla (boceto).
- [ ] Música y efectos de sonido.
- [ ] Si la pantalla de inicio muestra créditos o récords.

## Requisitos

- La pantalla de inicio DEBE permitir ir a la selección de personaje.
- La selección DEBE mostrar el powerup pasivo y el ataque de poder de cada personaje.
- Volver desde la pantalla de Game Over (`10-game-over`) DEBE llevar a la pantalla de inicio.

## Criterios de aceptación

- [ ] Se puede llegar a la selección y elegir cualquiera de los cuatro personajes.
- [ ] Todos los textos vienen de `src/i18n/`.
