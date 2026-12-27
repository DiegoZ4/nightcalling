# 03. Personajes

**Estado:** implementado
**Depende de:** 02-controles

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
- El ataque de poder de cada personaje DEBE aplicar el efecto de su fila de la tabla a los enemigos en pantalla.
- Contra el jefe, el ataque de poder DEBE quitar 1/4 de su energía total (`05-jefe-final`).
- Los powerups pasivos NO DEBEN volverse invencibilidad.
- El personaje activo DEBE fijarse con `ACTIVE_CHARACTER` en `src/config.ts`, con valor `momia`, hasta que exista la selección de personaje.

## Valores de ajuste

| Clave | Valor | Notas |
| --- | --- | --- |
| `PLAYER_MAX_ENERGY` | 100 | Supuesto. Igual para los cuatro. |
| `VENDAS_HEAL_PER_HIT` | 2 | Supuesto. |
| `COLMILLOS_STEAL_PER_HIT` | 1 | Supuesto. |
| `ARMADURA_DAMAGE_REDUCTION` | 0.25 | Supuesto. Reduce 25% del daño recibido. |
| `GARRAS_RUN_DAMAGE_MULT` | 1.5 | Supuesto. |
| `AULLIDO_ATTACK_SPEED_MULT` | 1.3 | Supuesto. Dura `AULLIDO_DURATION_MS`. |
| `AULLIDO_DURATION_MS` | 5000 | Supuesto. Duración del aullido. |
| `BLIND_DURATION_MS` | 5000 | Supuesto. Duración de la ceguera y de la lentitud de la tormenta de arena (Momia). |
| `SLOW_MULT` | 0.5 | Supuesto. Velocidad de los enemigos afectados por la tormenta de arena (Momia). |
| `STUN_DURATION_MS` | 1500 | Supuesto. Duración del aturdimiento de la descarga (Frankenstein). |
| `DRACULA_POWER_STEAL` | 10 | Supuesto. Energía que roba el enjambre de murciélagos (Drácula) a cada enemigo afectado. |

## Casos límite

- El powerup de Armadura NO DEBE reducir el daño de los ataques de poder del jefe por debajo de 0.
- Vendas NO DEBE curar por encima de la energía máxima.

## Supuestos

- Stats base (velocidad, daño, alcance) iguales para los cuatro personajes. Diferenciarlas es una mejora posterior.

## Fuera de alcance

- Desbloqueo de personajes.
- Habilidades adicionales fuera de las listadas.

## Criterios de aceptación

- [x] Cada personaje activa su powerup pasivo y su ataque de poder.
- [x] Las pruebas de daño, curación y robo de vida usan valores de `src/config.ts`.
