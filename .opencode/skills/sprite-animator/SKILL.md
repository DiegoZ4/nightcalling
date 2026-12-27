---
name: Sprite Animator
description: Crea hojas de sprites, frames y animaciones pixel art para personajes, enemigos y el jefe, con sus definiciones para Phaser
---

## Entradas

- Descripción del personaje o enemigo, según el spec correspondiente.
- Tamaño de frame y paleta de `specs/09-localizacion-y-arte.md`.
- Lista de animaciones necesarias: `idle`, `walk`, `run`, `jump`, `punch`, `kick`, `special`, `hurt`, `ko`.

## Proceso

1. Define el tamaño de frame y el número de frames por animación antes de generar imágenes.
2. Genera o edita los frames manteniendo el mismo tamaño, pivote (`origen`) y línea de suelo.
3. Organiza una hoja de sprites por personaje en `public/assets/sprites/<personaje>/`.
4. Escribe la definición de animaciones en `src/sprites/<personaje>.ts` (solo cuando el spec de implementación lo autorice) con nombre, frames, velocidad y si hace loop.
5. Muestra una previsualización o una tira de frames al usuario antes de registrar el asset como aprobado.

## Reglas

- Mismo pivote en todos los frames de una animación para evitar saltos.
- Las animaciones de ataque tienen frames de inicio, golpe y recuperación. El frame de golpe define la hitbox.
- Documenta en el manifest: archivo, frames, tamaño, fps y loop.
- No dupliques animaciones: un personaje reutiliza las de otro solo si el spec lo dice.
