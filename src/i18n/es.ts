export const es = {
  'hud.player_energy': 'Energía',
  'stage.controls': '←→↑↓ mover · J pegar · K patear',
} as const;

export type TextKey = keyof typeof es;
