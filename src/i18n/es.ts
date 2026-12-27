export const es = {
  'hud.player_energy': 'Energía',
  'stage.controls': '←→↑↓ mover · A pegar · S patear · D saltar · Espacio poder · →→ ←← correr',
} as const;

export type TextKey = keyof typeof es;
