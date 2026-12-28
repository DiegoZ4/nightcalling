# 07. HUD

**Estado:** implementado
**Depende de:** 02-controles

## Objetivo

Mostrar al jugador su estado durante la partida: energía, vidas, barra de poder y energía del jefe.

## Elementos

- **Barra de energía:** del personaje, arriba a la izquierda.
- **Vidas:** 3 vidas, junto a la barra de energía.
- **Barra de poder:** se llena al golpear. Cuando está llena, la UI DEBE avisarlo y mostrar que Espacio está disponible.
- **Barra de energía del jefe:** arriba al centro, visible solo durante la pelea.

## Requisitos

- El HUD DEBE mostrar la energía del personaje en todo momento.
- Al llegar la energía a 0, el jugador DEBE perder una vida. Si le quedan vidas, DEBE reaparecer con energía completa.
- Si el jugador pierde las 3 vidas, DEBE emitir un evento de fin de partida y dejar de aceptar entrada de juego. Qué pantalla se muestra después queda fuera de este spec.
- La barra de poder DEBE aumentar cada vez que el jugador golpea a un enemigo.
- Cuando la barra de poder está llena, la UI DEBE mostrar un aviso con la clave `hud.powerReady`.
- La barra de energía del jefe DEBE mostrarse solo mientras el jefe está activo.

## Valores de ajuste

| Clave | Valor | Notas |
| --- | --- | --- |
| `LIVES` | 3 | Aprobado. |
| `POWER_MAX` | 100 | Supuesto. |
| `POWER_PER_HIT` | 5 | Supuesto. |

## Casos límite

- Si la energía baja a 0 durante la última vida, el jugador DEBE emitir el evento de fin de partida sin reaparecer.
- Si la barra de poder está llena al perder una vida, DEBE conservarse.

## Criterios de aceptación

- [x] El HUD refleja cada cambio de energía, vidas y poder.
- [x] El aviso de poder listo aparece solo con la barra llena.
