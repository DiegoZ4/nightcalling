---
description: Cerrar un spec implementado (verificar, marcar como implementado, commit y push)
agent: build
---

Cierra el spec $ARGUMENTS.

1. Abre el spec en `specs/`. Si no existe o su estado no es `implementado`, detente y explícalo. Si el spec no se indica, usa el que corresponda a la rama actual.
2. Confirma que estás en la rama del spec (`spec/NN-nombre` o la que esté usando el usuario). Si no, detente y pregunta.
3. Ejecuta `npm run typecheck`, `npm test` y `npm run build`. Si alguno falla, detente y no cierres el spec.
4. Revisa cada criterio de aceptación. Muestra al usuario los que no estén comprobados y pide confirmación explícita antes de cerrar. Si el usuario no confirma, no cambies nada.
5. Marca con `[x]` solo los criterios comprobados.
6. Haz commit con el mensaje `docs: marca spec NN como implementado` y haz `git push -u origin <rama>`.
7. No mergees a `main`. El merge lo pide el usuario después de `/verify`.

Al final resume los archivos cambiados, los comandos ejecutados con su resultado y los criterios pendientes.
