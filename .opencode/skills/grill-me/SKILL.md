---
name: Grill Me
description: Entrevista al usuario con preguntas de opción múltiple, una por turno, para aclarar un requisito antes de escribir un spec
---

## Objetivo

Llegar a un entendimiento compartido antes de escribir cualquier spec. No escribas el spec aquí; eso lo hace la skill `spec`.

## Proceso

1. Lee los specs existentes relacionados en `specs/` para no repreguntar lo que ya está decidido.
2. Haz las preguntas con la herramienta `question`, con opciones concretas. Una pregunta por turno, salvo que las preguntas sean independientes y el usuario pueda responderlas juntas.
3. Pon la opción recomendada primera y agrega "(Recomendada)" a su etiqueta.
4. Recorre estas áreas según aplique: comportamiento esperado, casos límite, estados de error, valores iniciales, dependencias con otros specs, criterios de aceptación y qué queda fuera del alcance.
5. Repregunta cuando una respuesta sea ambigua. No asumas valores de juego (daño, velocidad, tiempos) sin confirmarlos.
6. Termina cuando puedas resumir el alcance en 3 a 5 frases y el usuario lo confirme.

## Formato de preguntas

- Encabezado corto (máximo 30 caracteres) y pregunta completa.
- De 2 a 4 opciones. Cada una con una descripción de una línea que explique la consecuencia.
- Para valores numéricos, ofrece opciones con el valor propuesto y uno alternativo, y acepta texto libre.
- Para decisiones de dependencias, indica qué spec quedaría bloqueado por cada opción.

## Reglas

- No propongas código ni arquitectura de implementación en esta etapa.
- Si el usuario dice "decide tú", propón un valor, explica por qué y marca el punto como supuesto en el spec.
- Al terminar, resume las decisiones tomadas en una lista corta antes de pasar a `spec`.
