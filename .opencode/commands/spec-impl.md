---
description: Implementar un spec aprobado
agent: build
---

Usa la skill `spec-impl` para implementar el spec $ARGUMENTS.

Si el spec no existe en `specs/` o su estado no es `aprobado`, detente y explícalo. Revisa también todos los specs referenciados en `Depende de` y en los requisitos: si alguno no está `aprobado` o `implementado`, detente y lista los bloqueantes. No escribas código en ese caso.

Antes de implementar, crea o cambia a la rama `spec/NN-nombre` desde `main`. No hagas commits ni merges.
