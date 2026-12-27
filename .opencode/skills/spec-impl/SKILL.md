---
name: Spec Impl
description: Implementa un spec aprobado en src/, con pruebas y sin salirse del alcance
---

## Antes de escribir código

1. Abre el spec en `specs/` y confirma que `**Estado:** aprobado`. Si no lo está, detente.
2. Valida dependencias con este procedimiento:
   - Reúne todos los specs referenciados: los de `Depende de` y cualquier `NN-nombre` que aparezca entre paréntesis en los requisitos.
   - Abre cada uno y confirma que su estado es `aprobado` o `implementado`.
   - Si alguno está en `borrador` o no existe, DETENTE. Lista los specs bloqueantes y no escribas código.
3. Lee `AGENTS.md` y la estructura actual de `src/`.
4. Lista los requisitos (DEBE / NO DEBE) y los criterios de aceptación. Si algo es ambiguo, usa la skill `grill-me` para aclararlo antes de implementar (una pregunta de opción múltiple por turno).
5. Crea o cambia a la rama `spec/NN-nombre` desde `main`. Si la rama ya existe, pregunta antes de reutilizarla. No hagas commits.

## Implementación

- Empieza por la lógica pura en `src/game/` y sus pruebas con Vitest.
- Después implementa escenas y sprites, que solo traducen eventos.
- Los valores de ajuste van en `src/config.ts`. Ningún número de juego suelto en escenas.
- Los textos van en `src/i18n/es.ts` con las claves del spec. Agrega la misma clave en `en.ts` cuando exista.
- No implementes requisitos de otros specs ni "mejoras" que no estén en el spec.
- Si el spec no alcanza para implementar algo, detente y propone un cambio de spec.

## Verificación antes de cerrar

1. `npm run typecheck`, `npm test` y `npm run build`.
2. Revisa cada criterio de aceptación y márcalo solo si lo comprobaste.
3. Actualiza el estado del spec a `implementado` solo si todos los criterios se cumplen. Si algo queda pendiente, deja `aprobado` y explica qué falta.

## Reporte final

Archivos creados o modificados, criterios cumplidos, comandos ejecutados con su resultado y pendientes. No declares que una comprobación pasó si no la ejecutaste.
