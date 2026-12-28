import Phaser from 'phaser';
import { GAME_HEIGHT, GAME_WIDTH, LIVES, PLAYER_MAX_ENERGY, POWER_MAX } from '../config';
import { canFirePower } from '../game/input';
import { clamp } from '../game/movement';
import { t } from '../i18n';

const LEFT = 16;
const ENERGY_Y = 36;
const POWER_Y = 56;
const BAR_WIDTH = 200;
const BAR_HEIGHT = 12;
const LIFE_SIZE = 12;
const LIFE_GAP = 6;
const LIFE_X = LEFT + BAR_WIDTH + 16;
const BOSS_BAR_WIDTH = 300;
const BOSS_BAR_HEIGHT = 10;
const BOSS_BAR_Y = 14;
const HUD_DEPTH = GAME_HEIGHT + 1;

export interface HudState {
  readonly energy: number;
  readonly lives: number;
  readonly power: number;
  readonly boss: { readonly energy: number; readonly maxEnergy: number } | null;
}

export class Hud {
  private readonly graphics: Phaser.GameObjects.Graphics;
  private readonly powerReady: Phaser.GameObjects.Text;

  constructor(scene: Phaser.Scene) {
    this.graphics = scene.add.graphics().setScrollFactor(0).setDepth(HUD_DEPTH);
    scene.add
      .text(LEFT, 14, t('hud.player_energy'), { fontFamily: 'monospace', fontSize: '14px', color: '#ffffff' })
      .setScrollFactor(0)
      .setDepth(HUD_DEPTH);
    this.powerReady = scene.add
      .text(LEFT, POWER_Y + BAR_HEIGHT + 4, t('hud.powerReady'), { fontFamily: 'monospace', fontSize: '14px', color: '#f1c40f' })
      .setScrollFactor(0)
      .setDepth(HUD_DEPTH)
      .setVisible(false);
  }

  draw(state: HudState): void {
    this.graphics.clear();
    this.drawBar(LEFT, ENERGY_Y, BAR_WIDTH, BAR_HEIGHT, state.energy / PLAYER_MAX_ENERGY, 0x3cd070);
    this.drawBar(LEFT, POWER_Y, BAR_WIDTH, BAR_HEIGHT, state.power / POWER_MAX, 0xf1c40f);
    this.drawLives(state.lives);
    this.powerReady.setVisible(canFirePower(state.power, POWER_MAX));
    if (state.boss) this.drawBossBar(state.boss.energy, state.boss.maxEnergy);
  }

  private drawLives(lives: number): void {
    for (let i = 0; i < LIVES; i++) {
      const x = LIFE_X + i * (LIFE_SIZE + LIFE_GAP);
      this.graphics.fillStyle(i < lives ? 0xe74c3c : 0x000000, i < lives ? 1 : 0.6);
      this.graphics.fillRect(x, ENERGY_Y, LIFE_SIZE, LIFE_SIZE);
    }
  }

  private drawBossBar(energy: number, maxEnergy: number): void {
    const x = (GAME_WIDTH - BOSS_BAR_WIDTH) / 2;
    this.drawBar(x, BOSS_BAR_Y, BOSS_BAR_WIDTH, BOSS_BAR_HEIGHT, energy / maxEnergy, 0x8e44ad);
  }

  private drawBar(x: number, y: number, width: number, height: number, ratio: number, color: number): void {
    this.graphics.fillStyle(0x000000, 0.6);
    this.graphics.fillRect(x, y, width, height);
    this.graphics.fillStyle(color, 1);
    this.graphics.fillRect(x, y, width * clamp(ratio, 0, 1), height);
  }
}
