---
name: Pixel Art Style
description: Reglas de estilo, paleta y prompts consistentes para el pixel art de Casa del Espanto generado con IA
---

## Fuente de verdad

La paleta, la resolución base y el tono visual se toman de `specs/09-localizacion-y-arte.md`. Esta skill solo aplica esas reglas; no las cambia.

## Prompts

- Incluir siempre: estilo pixel art, resolución y tamaño de sprite, vista lateral (beat 'em up), fondo transparente, paleta de la lista aprobada y tono de terror.
- Describir pose, acción y dirección en una frase corta.
- Evitar nombres de personajes, marcas o franquicias reales.
- Guardar el prompt junto al asset en el manifest para poder reproducirlo.

## Consistencia

- Misma paleta y misma escala de píxel en todos los assets del juego.
- Contornos de un solo color oscuro por personaje.
- Revisar cada asset nuevo junto a los ya aprobados antes de registrarlo.
- Si un asset no encaja con el resto, proponer una corrección y no registrarlo.

## Revisión

Antes de pedir aprobación, verificar:

1. Tamaño correcto y fondo transparente.
2. Colores dentro de la paleta.
3. Legible a escala 1x y 2x.
4. Sin texto ni marcas dentro de la imagen.
