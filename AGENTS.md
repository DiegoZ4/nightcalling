# AGENTS.md

Casa del Espanto: beat 'em up de terror estilo arcade (tipo Tortugas Ninja) con pixel art generado con IA. Primero jugable en navegador y después en móvil. Stack: Phaser 3.90 + TypeScript + Vite. Móvil con Capacitor viene después del MVP.

## Metodología: spec-driven (obligatoria)

- Ningún código de juego (`src/`) se crea ni se modifica sin un spec en `specs/` con estado **aprobado**.
- Flujo: `/spec` (entrevista con `grill-me` y borrador) → revisión del usuario → `/spec-approve` → `/spec-impl` → `/verify` → `/spec-end`.
- Estados válidos: `borrador`, `aprobado`, `implementado`.
- Solo el usuario aprueba un spec. El agente nunca pasa un spec a `aprobado` por iniciativa propia.
- Un spec no se implementa si él o cualquier spec que referencia (en `Depende de` o en sus requisitos) no está `aprobado` o `implementado`.
- Una rama por spec: `spec/NN-nombre`, creada desde `main` al empezar `/spec-impl`. No se mergea a `main` hasta que `/verify` pase y el usuario lo pida.
- Commits y merges solo cuando el usuario lo pida explícitamente. `/spec-end` es esa petición para cerrar un spec: verifica, marca `implementado`, hace commit y push. Nunca mergea a `main`.
- Si un cambio contradice un spec aprobado, primero se actualiza el spec y se vuelve a aprobar.
- Los specs se escriben en español. El código y los nombres técnicos en inglés.

## Comandos

- `npm run dev`: servidor de desarrollo.
- `npm run typecheck`: verificación de tipos (`tsc --noEmit`).
- `npm test`: pruebas unitarias con Vitest.
- `npm run build`: typecheck + build de producción.
- `npm run e2e`: pruebas de navegador con Playwright (cuando exista el spec de e2e).

Antes de declarar un cambio terminado, correr `typecheck`, `test` y `build`.

## Arquitectura

- `src/config.ts`: valores de ajuste (vidas, daño, velocidades, costo del poder, energía). No hardcodear estos valores en escenas.
- `src/game/`: reglas puras (vida, daño, poder, vidas, oleadas). Sin imports de Phaser. Testeables con Vitest.
- `src/scenes/`: escenas de Phaser. Traducen eventos de `src/game/` a animaciones. No contienen reglas.
- `src/i18n/`: textos visibles. `es.ts` es el idioma por defecto y `en.ts` llega después. Ningún texto del juego va hardcodeado.
- `src/sprites/`: definiciones de frames y animaciones.
- `public/assets/`: arte pixel aprobado por el usuario.

## Arte

- El pixel art se genera con IA y se trabaja con el agente `pixel-artist`.
- La paleta, la resolución y las reglas de estilo están en `specs/09-localizacion-y-arte.md`.
- Un asset solo entra al juego cuando el usuario lo aprueba.

## Convenciones

- Código y nombres técnicos en inglés. Textos visibles en el juego a través de `src/i18n/`.
- Comentarios en español, solo cuando el porqué no es evidente.
- Mantener la lógica fuera de las escenas. Si una regla cambia, cambiarla en `src/game/` y en su prueba.
- No usar personajes, marcas ni nombres reales. Todo el contenido es ficticio.
- No exponer credenciales ni datos sensibles en código, consola o respuestas.

## Idioma

Responder al usuario en español.
