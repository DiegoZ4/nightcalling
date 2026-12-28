export const es = {
  'hud.player_energy': 'Energía',
  'stage.controls': '←→↑↓ mover · A pegar · S patear · D saltar · Espacio poder · →→ ←← correr',
  'zone.interior': 'Interior de la casa',
  'zone.patio': 'Patio y cementerio',
  'zone.vivero': 'Vivero',
  'zone.boss': 'Sala del jefe',
} as const;

export type TextKey = keyof typeof es;
