# 09. Localización y arte

**Estado:** borrador
**Depende de:** 00-vision

## Localización

- Idioma por defecto: español (`src/i18n/es.ts`).
- Segundo idioma: inglés (`src/i18n/en.ts`), en una etapa posterior.
- Las claves siguen el formato `escena.elemento` en minúsculas con punto.
- Ningún texto visible DEBE estar hardcodeado en el código.
- Los textos del juego se escriben en español y se listan con su clave en los specs.

## Arte: reglas generales

- Pixel art generado con IA, trabajado con el agente `pixel-artist`.
- Vista lateral, estilo beat 'em up.
- Mismo tamaño de frame y pivote en todas las animaciones de un personaje.
- Un asset entra al juego solo cuando el usuario lo aprueba y queda en `public/assets/manifest.json`.

## Paleta y resolución (pendiente)

- [ ] Resolución base del sprite de personaje (propuesta: 64×64 por frame).
- [ ] Resolución del fondo y escala de juego.
- [ ] Paleta de colores aprobada (máximo de colores por personaje y compartida).
- [ ] Tono de sombras y luces del escenario.
- [ ] Resolución de pantalla para convertir a píxeles la franja de profundidad de `06-escenario-1` (`ZONE_DEPTH_MIN_PCT` y `ZONE_DEPTH_MAX_PCT`).

## Trabajo pendiente desde 06-escenario-1

- [x] Colores pastel de placeholder por zona: elegidos en `06-escenario-1` (Interior rosa, Patio azul, Vivero verde, Sala del jefe morado). Revisar en la revisión de arte.
- [ ] Añadir las claves `zone.interior`, `zone.patio`, `zone.vivero` y `zone.boss` a `src/i18n/` como textos de placeholder para pruebas, según la tabla de `06-escenario-1`. No se traducen al inglés salvo que pasen al juego final.

## Requisitos

- Cada asset DEBE tener su tamaño, número de frames y uso documentado en el manifest.
- Ningún asset DEBE usar nombres, marcas ni escudos reales.

## Criterios de aceptación

- [ ] La paleta está aprobada y documentada.
- [ ] Todos los assets usados en el juego están aprobados en el manifest.
