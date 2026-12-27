---
name: Backend
description: Solo para funciones de servidor del proyecto (ranking, guardado, multijugador). No usar en el MVP salvo que un spec lo pida
---

## Cuándo aplica

- Solo cuando existe un spec aprobado que lo requiera: ranking global, guardado en la nube o multijugador.
- El MVP es local. Los puntajes y progreso se guardan en `localStorage`, como en `08-arquero-arcade/src/game/scores.ts`.

## Principios

- Ninguna regla de juego vive en el servidor sin un spec que lo justifique.
- Validar todo lo que llega del cliente. El cliente nunca es confiable para puntajes.
- Secretos y claves solo en variables de entorno. Nunca en el repositorio ni en el código del cliente.
- Las respuestas de error no exponen detalles internos.

## Antes de implementar

- Definir el contrato de la API en un spec (rutas, entradas, salidas, errores).
- Decidir el proveedor con el usuario. No asumir una base de datos ni un hosting.
- Revisar las skills de Supabase si el proveedor es Supabase.
