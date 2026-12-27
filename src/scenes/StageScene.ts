import Phaser from 'phaser';
import {
  ENEMY_ATTACK_INTERVAL_MS,
  ENEMY_HIT_DAMAGE,
  ENEMY_MAX_ENERGY,
  ENEMY_SPEED,
  ENEMY_START_X,
  FIGHTER_HEIGHT,
  FIGHTER_START_Y,
  FIGHTER_WIDTH,
  FLOOR_BOTTOM_Y,
  FLOOR_TOP_Y,
  GAME_HEIGHT,
  GAME_WIDTH,
  PLAYER_MAX_ENERGY,
  PLAYER_SPEED,
  PLAYER_START_X,
} from '../config';
import { applyDamage } from '../game/energy';
import { landHit, startAttack, tickAttack, type Attack, type AttackKind } from '../game/attack';
import { tickEnemyAttack } from '../game/enemy';
import { clamp, isInRange, moveToward } from '../game/movement';
import { t } from '../i18n';

const BAR_WIDTH = 200;
const BAR_HEIGHT = 12;
const ENEMY_BAR_WIDTH = 40;

export class StageScene extends Phaser.Scene {
  private cursors!: Phaser.Types.Input.Keyboard.CursorKeys;
  private punchKey!: Phaser.Input.Keyboard.Key;
  private kickKey!: Phaser.Input.Keyboard.Key;
  private player!: Phaser.GameObjects.Rectangle;
  private enemy!: Phaser.GameObjects.Rectangle;
  private bars!: Phaser.GameObjects.Graphics;
  private playerEnergy = PLAYER_MAX_ENERGY;
  private enemyEnergy = ENEMY_MAX_ENERGY;
  private attack: Attack | null = null;
  private enemyAttackElapsedMs = 0;
  private resetting = false;

  constructor() {
    super('StageScene');
  }

  create(): void {
    this.playerEnergy = PLAYER_MAX_ENERGY;
    this.enemyEnergy = ENEMY_MAX_ENERGY;
    this.attack = null;
    this.enemyAttackElapsedMs = 0;
    this.resetting = false;

    this.cameras.main.setBackgroundColor(0x1a1a24);

    const floor = this.add.graphics().setDepth(0);
    floor.fillStyle(0x3a3a48, 1);
    floor.fillRect(0, FLOOR_TOP_Y, GAME_WIDTH, GAME_HEIGHT - FLOOR_TOP_Y);
    floor.lineStyle(2, 0x9a9ab0, 1);
    floor.lineBetween(0, FLOOR_TOP_Y, GAME_WIDTH, FLOOR_TOP_Y);
    floor.lineBetween(0, FLOOR_BOTTOM_Y, GAME_WIDTH, FLOOR_BOTTOM_Y);

    this.player = this.add
      .rectangle(PLAYER_START_X, FIGHTER_START_Y, FIGHTER_WIDTH, FIGHTER_HEIGHT, 0x4aa3ff)
      .setOrigin(0.5, 1)
      .setDepth(FIGHTER_START_Y);

    this.enemy = this.add
      .rectangle(ENEMY_START_X, FIGHTER_START_Y, FIGHTER_WIDTH, FIGHTER_HEIGHT, 0xc0392b)
      .setOrigin(0.5, 1)
      .setDepth(FIGHTER_START_Y);

    const keyboard = this.input.keyboard;
    if (!keyboard) throw new Error('Teclado no disponible');
    this.cursors = keyboard.createCursorKeys();
    this.punchKey = keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.J);
    this.kickKey = keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.K);

    this.bars = this.add.graphics().setDepth(GAME_HEIGHT + 1);
    this.add
      .text(16, 14, t('hud.player_energy'), { fontFamily: 'monospace', fontSize: '14px', color: '#ffffff' })
      .setDepth(GAME_HEIGHT + 1);
    this.add
      .text(16, GAME_HEIGHT - 28, t('stage.controls'), { fontFamily: 'monospace', fontSize: '14px', color: '#cfcfe0' })
      .setDepth(GAME_HEIGHT + 1);
  }

  update(_time: number, delta: number): void {
    if (this.resetting) return;

    this.movePlayer(delta);
    this.updateAttacks(delta);
    this.updateEnemy(delta);
    this.drawBars();

    if (this.playerEnergy <= 0) {
      this.resetting = true;
      this.scene.restart();
    }
  }

  private movePlayer(delta: number): void {
    let dirX = 0;
    let dirY = 0;
    if (this.cursors.left.isDown) dirX -= 1;
    if (this.cursors.right.isDown) dirX += 1;
    if (this.cursors.up.isDown) dirY -= 1;
    if (this.cursors.down.isDown) dirY += 1;

    const length = Math.hypot(dirX, dirY);
    if (length === 0) return;

    const step = (PLAYER_SPEED * delta) / 1000;
    this.player.x = clamp(this.player.x + (dirX / length) * step, 0, GAME_WIDTH);
    this.player.y = clamp(this.player.y + (dirY / length) * step, FLOOR_TOP_Y, FLOOR_BOTTOM_Y);
    this.player.setDepth(this.player.y);
  }

  private updateAttacks(delta: number): void {
    if (this.attack) this.attack = tickAttack(this.attack, delta);

    const pressed: AttackKind[] = [];
    if (Phaser.Input.Keyboard.JustDown(this.punchKey)) pressed.push('punch');
    if (Phaser.Input.Keyboard.JustDown(this.kickKey)) pressed.push('kick');
    this.attack = startAttack(this.attack, pressed);

    if (this.attack) {
      const result = landHit(this.attack, this.isEnemyInRange(), this.enemyEnergy);
      this.attack = result.attack;
      this.enemyEnergy = applyDamage(this.enemyEnergy, result.damage);
      if (this.enemyEnergy <= 0 && this.enemy.visible) {
        this.enemy.setVisible(false).setActive(false);
      }
    }
  }

  private updateEnemy(delta: number): void {
    if (this.enemyEnergy <= 0) return;

    if (!this.isEnemyInRange()) this.moveEnemy(delta);

    const tick = tickEnemyAttack(
      this.enemyAttackElapsedMs,
      delta,
      this.isEnemyInRange(),
      ENEMY_ATTACK_INTERVAL_MS,
    );
    this.enemyAttackElapsedMs = tick.elapsedMs;
    if (tick.attacks) {
      this.playerEnergy = applyDamage(this.playerEnergy, ENEMY_HIT_DAMAGE);
    }
  }

  private moveEnemy(delta: number): void {
    const step = (ENEMY_SPEED * delta) / 1000;
    this.enemy.x = moveToward(this.enemy.x, this.player.x, step);
    this.enemy.y = moveToward(this.enemy.y, this.player.y, step);
    this.enemy.setDepth(this.enemy.y);
  }

  private isEnemyInRange(): boolean {
    return isInRange(this.player.x, this.player.y, this.enemy.x, this.enemy.y);
  }

  private drawBars(): void {
    this.bars.clear();
    this.drawBar(16, 36, BAR_WIDTH, BAR_HEIGHT, this.playerEnergy / PLAYER_MAX_ENERGY, 0x3cd070);

    if (this.enemyEnergy > 0) {
      const x = this.enemy.x - ENEMY_BAR_WIDTH / 2;
      const y = this.enemy.y - FIGHTER_HEIGHT - 10;
      this.drawBar(x, y, ENEMY_BAR_WIDTH, 6, this.enemyEnergy / ENEMY_MAX_ENERGY, 0xe74c3c);
    }
  }

  private drawBar(x: number, y: number, width: number, height: number, ratio: number, color: number): void {
    this.bars.fillStyle(0x000000, 0.6);
    this.bars.fillRect(x, y, width, height);
    this.bars.fillStyle(color, 1);
    this.bars.fillRect(x, y, width * clamp(ratio, 0, 1), height);
  }
}
