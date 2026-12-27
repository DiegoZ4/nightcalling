---
name: Frontend Game
description: Convenciones de Phaser 3 y TypeScript para escenas, input (teclado y táctil), HUD, cámara y localización
---

## Estructura

- `src/main.ts`: arranque de Phaser y registro de escenas.
- `src/scenes/`: una escena por pantalla (`BootScene`, `StartScene`, `CharacterSelectScene`, `StageScene`, `BossScene`, `GameOverScene`).
- `src/game/`: reglas puras. Sin imports de Phaser.
- `src/i18n/`: `t(key)` para todos los textos visibles.

## Escenas

- Las escenas leen estado y reaccionan a eventos. No calculan daño, vidas ni poder.
- Limpiar listeners y timers en `shutdown`.
- Los objetos visuales de un personaje se crean desde una función de fábrica, no duplicados por escena.

## Input

- Teclado: flechas para movimiento, `A`/`B`/`C` según el spec de controles, `Espacio` para la barra de poder.
- Detectar "doble toque" para correr con una ventana de tiempo de `config.ts`.
- Mapear teclas en un único lugar para poder cambiarlas.
- Táctil: botones en pantalla con el mismo mapa de acciones que el teclado. No duplicar la lógica por dispositivo.

## Profundidad y perspectiva

- El movimiento arriba/abajo cambia la profundidad (`y` en el suelo) y el escalado del sprite. Las posiciones visuales se calculan en una sola función, como `layout.ts` en el proyecto `08-arquero-arcade`.
- El orden de dibujado sigue la `y` del sprite.

## HUD

- Barra de energía por personaje, vidas y barra de poder con indicador visual cuando esté llena.
- El HUD solo lee estado. Los valores llegan desde `src/game/`.

## Localización

- Ningún texto visible en el código. Siempre `t('clave')`.
- Las claves siguen el formato `escena.elemento` en minúsculas con punto.

## Pruebas

- Lógica en `src/game/` con Vitest. Inyectar `rng` y el reloj para pruebas deterministas.
- Flujos completos en Playwright cuando exista el spec de e2e.
