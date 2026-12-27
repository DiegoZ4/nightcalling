---
name: Spec
description: Crea o actualiza un spec en specs/ con estado borrador, siguiendo la plantilla del proyecto
---

## Ubicación y nombre

- Archivos en `specs/` con prefijo numérico: `NN-nombre-corto.md`.
- Usa el siguiente número libre.

## Plantilla

```md
# NN. Título

**Estado:** borrador
**Depende de:** (specs o vacío)

## Objetivo

Qué problema resuelve y para quién, en 2 a 4 líneas.

## Requisitos

- El sistema DEBE ... (uno por comportamiento, verificable)

## Valores de ajuste

| Clave | Valor | Notas |
| --- | --- | --- |

## Casos límite y errores

- ...

## Fuera de alcance

- ...

## Supuestos

- Decisiones tomadas sin confirmación explícita del usuario. Marcar para revisión.

## Criterios de aceptación

- [ ] ...
```

## Reglas

- Escribir en español. Mantener en mayúsculas `DEBE` / `NO DEBE` en los requisitos.
- Cada requisito debe poder verificarse con una prueba o una revisión concreta.
- Los valores de juego (daño, velocidad, costos, tiempos) van en la tabla de valores de ajuste, no dispersos en el texto.
- Los textos visibles del juego se escriben en español y se listan con su clave sugerida (`scene.key`) para `src/i18n/`.
- El estado inicial es siempre `borrador`. Solo `/spec-approve` cambia el estado.
- `Depende de` DEBE listar todo spec referenciado en el documento, tanto en `Depende de` como en los requisitos entre paréntesis.
- No crear dependencias circulares. Si dos specs se necesitan mutuamente, dividir el contenido en un tercer spec o mover una parte al que no depende del otro.
- Un spec que referencia otro en `borrador` DEBE quedar en `borrador` también.
