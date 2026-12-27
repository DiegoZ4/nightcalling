# 03. Personajes

**Estado:** aprobado
**Depende de:** 02-controles, 07-hud

## Objetivo

Cuatro personajes jugables, cada uno con un powerup pasivo propio y un ataque de poder propio.

## Personajes

| Personaje | Ataque de poder (Espacio) | Powerup pasivo |
| --- | --- | --- |
| Momia | Tormenta de arena: enemigos ciegos y lentos | Vendas: recupera energía con cada golpe |
| Drácula | Enjambre de murciélagos que roba vida | Colmillos: cada golpe roba una pequeña cantidad de energía al enemigo |
| Frankenstein | Descarga eléctrica que aturde a todos | Armadura de placas: reduce el daño recibido |
| Hombre Lobo | Aullido lunar que aumenta la velocidad de ataque | Garras: más daño en ataques de correr |

## Requisitos

- Cada personaje DEBE tener las mismas acciones base de `02-controles`.
- Cada personaje DEBE tener su powerup pasivo activo mientras dure la partida.
- El ataque de poder DEBE eliminar a todos los enemigos normales en pantalla (`07-hud`).
- Contra el jefe, el ataque de poder DEBE quitar 1/4 de su energía total (`05-jefe-final`).
- Los powerups pasivos NO DEBEN volverse invencibilidad.

## Valores de ajuste

| Clave | Valor | Notas |
| --- | --- | --- |
| `PLAYER_MAX_ENERGY` | 100 | Supuesto. Igual para los cuatro. |
| `VENDAS_HEAL_PER_HIT` | 2 | Supuesto. |
| `COLMILLOS_STEAL_PER_HIT` | 1 | Supuesto. |
| `ARMADURA_DAMAGE_REDUCTION` | 0.25 | Supuesto. Reduce 25% del daño recibido. |
| `GARRAS_RUN_DAMAGE_MULT` | 1.5 | Supuesto. |
| `AULLIDO_ATTACK_SPEED_MULT` | 1.3 | Supuesto. Dura `AULLIDO_DURATION_MS`. |

## Casos límite

- El powerup de Armadura NO DEBE reducir el daño de los ataques de poder del jefe por debajo de 0.
- Vendas NO DEBE curar por encima de la energía máxima.

## Supuestos

- Stats base (velocidad, daño, alcance) iguales para los cuatro personajes. Diferenciarlas es una mejora posterior.

## Fuera de alcance

- Desbloqueo de personajes.
- Habilidades adicionales fuera de las listadas.

## Criterios de aceptación

- [ ] Cada personaje activa su powerup pasivo y su ataque de poder.
- [ ] Las pruebas de daño, curación y robo de vida usan valores de `src/config.ts`.
