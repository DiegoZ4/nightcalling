import Phaser from 'phaser';
import {
  ACTIVE_CHARACTER,
  ATTACK_DURATION_MS,
  DOUBLE_TAP_MS,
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
  JUMP_ATTACK_SPEED,
  JUMP_DURATION_MS,
  JUMP_HEIGHT,
  PLAYER_MAX_ENERGY,
  PLAYER_SPEED,
  PLAYER_START_X,
  POWER_BAR_MAX,
  POWER_BAR_TEST_VALUE,
  RUN_SPEED,
  SIMULTANEOUS_MS,
} from '../config';
import { applyDamage } from '../game/energy';
import { landHit, startAttack, tickAttack, type Attack, type AttackKind } from '../game/attack';
import {
  attackDurationFor,
  drainEnergy,
  incomingDamage,
  passiveHealOnHit,
  passiveStealOnHit,
  powerEffectOf,
  runDamageMultiplier,
  type CharacterId,
} from '../game/characters';
import {
  attackKindFor,
  canFirePower,
  EMPTY_BUFFER,
  isDoubleTap,
  readButtons,
  speedFor,
  type ButtonBuffer,
  type ButtonKind,
} from '../game/input';
import { jumpLift, stepJump } from '../game/jump';
import {
  applyStatus,
  canAttack,
  canMove,
  moveSpeedFor,
  NO_STATUS,
  tickEnemyAttack,
  tickStatus,
  type EnemyStatus,
} from '../game/enemy';
import { clamp, isInRange, moveToward } from '../game/movement';
import { t } from '../i18n';

const BAR_WIDTH = 200;
const BAR_HEIGHT = 12;
const ENEMY_BAR_WIDTH = 40;

const POSE_COLORS = { idle: 0x4aa3ff, run: 0xf4a261, jump: 0x7bd389 };
const ATTACK_COLORS: Record<AttackKind, number> = {
  punch: 0xffd166,
  kick: 0xef476f,
  special: 0x9b5de5,
  runAttack: 0x06d6a0,
  jumpAttack: 0x118ab2,
  power: 0xffffff,
};

export class StageScene extends Phaser.Scene {
  private cursors!: Phaser.Types.Input.Keyboard.CursorKeys;
  private punchKey!: Phaser.Input.Keyboard.Key;
  private kickKey!: Phaser.Input.Keyboard.Key;
  private jumpKey!: Phaser.Input.Keyboard.Key;
  private powerKey!: Phaser.Input.Keyboard.Key;
  private player!: Phaser.GameObjects.Rectangle;
  private enemy!: Phaser.GameObjects.Rectangle;
  private bars!: Phaser.GameObjects.Graphics;
  private playerY = FIGHTER_START_Y;
  private playerEnergy = PLAYER_MAX_ENERGY;
  private enemyEnergy = ENEMY_MAX_ENERGY;
  private attack: Attack | null = null;
  private buttons: ButtonBuffer = EMPTY_BUFFER;
  private rightTapAt: number | null = null;
  private leftTapAt: number | null = null;
  private runDirection: -1 | 0 | 1 = 0;
  private jumpElapsedMs: number | null = null;
  private enemyAttackElapsedMs = 0;
  private enemyStatus: EnemyStatus = NO_STATUS;
  private buffMs = 0;
  private readonly character: CharacterId = ACTIVE_CHARACTER;
  private resetting = false;

  constructor() {
    super('StageScene');
  }

  create(): void {
    this.playerY = FIGHTER_START_Y;
    this.playerEnergy = PLAYER_MAX_ENERGY;
    this.enemyEnergy = ENEMY_MAX_ENERGY;
    this.attack = null;
    this.buttons = EMPTY_BUFFER;
    this.rightTapAt = null;
    this.leftTapAt = null;
    this.runDirection = 0;
    this.jumpElapsedMs = null;
    this.enemyAttackElapsedMs = 0;
    this.enemyStatus = NO_STATUS;
    this.buffMs = 0;
    this.resetting = false;

    this.cameras.main.setBackgroundColor(0x1a1a24);

    const floor = this.add.graphics().setDepth(0);
    floor.fillStyle(0x3a3a48, 1);
    floor.fillRect(0, FLOOR_TOP_Y, GAME_WIDTH, GAME_HEIGHT - FLOOR_TOP_Y);
    floor.lineStyle(2, 0x9a9ab0, 1);
    floor.lineBetween(0, FLOOR_TOP_Y, GAME_WIDTH, FLOOR_TOP_Y);
    floor.lineBetween(0, FLOOR_BOTTOM_Y, GAME_WIDTH, FLOOR_BOTTOM_Y);

    this.player = this.add
      .rectangle(PLAYER_START_X, FIGHTER_START_Y, FIGHTER_WIDTH, FIGHTER_HEIGHT, POSE_COLORS.idle)
      .setOrigin(0.5, 1)
      .setDepth(FIGHTER_START_Y);

    this.enemy = this.add
      .rectangle(ENEMY_START_X, FIGHTER_START_Y, FIGHTER_WIDTH, FIGHTER_HEIGHT, 0xc0392b)
      .setOrigin(0.5, 1)
      .setDepth(FIGHTER_START_Y);

    const keyboard = this.input.keyboard;
    if (!keyboard) throw new Error('Teclado no disponible');
    this.cursors = keyboard.createCursorKeys();
    this.punchKey = keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.A);
    this.kickKey = keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.S);
    this.jumpKey = keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.D);
    this.powerKey = keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.SPACE);

    this.bars = this.add.graphics().setDepth(GAME_HEIGHT + 1);
    this.add
      .text(16, 14, t('hud.player_energy'), { fontFamily: 'monospace', fontSize: '14px', color: '#ffffff' })
      .setDepth(GAME_HEIGHT + 1);
    this.add
      .text(16, GAME_HEIGHT - 28, t('stage.controls'), { fontFamily: 'monospace', fontSize: '14px', color: '#cfcfe0' })
      .setDepth(GAME_HEIGHT + 1);
  }

  update(time: number, delta: number): void {
    if (this.resetting) return;

    this.enemyStatus = tickStatus(this.enemyStatus, delta);
    this.buffMs = Math.max(0, this.buffMs - delta);
    this.movePlayer(time, delta);
    this.updateJump(delta);
    this.updateAttacks(time, delta);
    this.updateEnemy(delta);
    this.drawPlayer();
    this.drawBars();

    if (this.playerEnergy <= 0) {
      this.resetting = true;
      this.scene.restart();
    }
  }

  private get running(): boolean {
    return this.runDirection !== 0;
  }

  private updateRun(now: number): void {
    if (Phaser.Input.Keyboard.JustDown(this.cursors.right)) {
      if (isDoubleTap(this.rightTapAt, now, DOUBLE_TAP_MS)) this.runDirection = 1;
      this.rightTapAt = now;
    }
    if (Phaser.Input.Keyboard.JustDown(this.cursors.left)) {
      if (isDoubleTap(this.leftTapAt, now, DOUBLE_TAP_MS)) this.runDirection = -1;
      this.leftTapAt = now;
    }
    if (this.runDirection === 1 && !this.cursors.right.isDown) this.runDirection = 0;
    if (this.runDirection === -1 && !this.cursors.left.isDown) this.runDirection = 0;
  }

  private movePlayer(now: number, delta: number): void {
    this.updateRun(now);

    let dirX = 0;
    let dirY = 0;
    if (this.cursors.left.isDown) dirX -= 1;
    if (this.cursors.right.isDown) dirX += 1;
    if (this.cursors.up.isDown) dirY -= 1;
    if (this.cursors.down.isDown) dirY += 1;

    const seconds = delta / 1000;
    if (this.attack?.kind === 'jumpAttack') {
      this.player.x = clamp(this.player.x + (dirX || 1) * JUMP_ATTACK_SPEED * seconds, 0, GAME_WIDTH);
    }

    const length = Math.hypot(dirX, dirY);
    if (length === 0) return;

    const speed = speedFor(this.runDirection, dirX, RUN_SPEED, PLAYER_SPEED);
    const step = speed * seconds;
    this.player.x = clamp(this.player.x + (dirX / length) * step, 0, GAME_WIDTH);
    this.playerY = clamp(this.playerY + (dirY / length) * step, FLOOR_TOP_Y, FLOOR_BOTTOM_Y);
  }

  private updateJump(delta: number): void {
    this.jumpElapsedMs = stepJump(
      this.jumpElapsedMs,
      Phaser.Input.Keyboard.JustDown(this.jumpKey),
      delta,
      JUMP_DURATION_MS,
    );
  }

  private updateAttacks(now: number, delta: number): void {
    if (this.attack) this.attack = tickAttack(this.attack, delta);

    const pressed: ButtonKind[] = [];
    if (Phaser.Input.Keyboard.JustDown(this.punchKey)) pressed.push('punch');
    if (Phaser.Input.Keyboard.JustDown(this.kickKey)) pressed.push('kick');
    const result = readButtons(this.buttons, pressed, now, SIMULTANEOUS_MS, this.attack !== null);
    this.buttons = result.buffer;

    let kind = attackKindFor(result.start, { running: this.running, airborne: this.jumpElapsedMs !== null });
    if (
      kind === null &&
      Phaser.Input.Keyboard.JustDown(this.powerKey) &&
      canFirePower(POWER_BAR_TEST_VALUE, POWER_BAR_MAX)
    ) {
      kind = 'power';
    }
    const started = startAttack(this.attack, kind, attackDurationFor(ATTACK_DURATION_MS, this.buffMs > 0));
    if (started !== this.attack) {
      if (started?.kind === 'runAttack') this.runDirection = 0;
      if (started?.kind === 'power') this.applyPower();
    }
    this.attack = started;

    if (this.attack) {
      const hit = landHit(this.attack, this.isEnemyInRange(), this.enemyEnergy, runDamageMultiplier(this.character));
      this.attack = hit.attack;
      this.enemyEnergy = applyDamage(this.enemyEnergy, hit.damage);
      if (hit.damage > 0) this.applyHitPassives();
      if (this.enemyEnergy <= 0 && this.enemy.visible) {
        this.enemy.setVisible(false).setActive(false);
      }
    }
  }

  private applyPower(): void {
    const effect = powerEffectOf(this.character);
    this.enemyStatus = applyStatus(this.enemyStatus, {
      blindMs: effect.blindMs,
      slowMs: effect.slowMs,
      stunMs: effect.stunMs,
    });
    this.buffMs = Math.max(this.buffMs, effect.buffMs);
    const drained = drainEnergy(this.enemyEnergy, this.playerEnergy, effect.stealEnergy, PLAYER_MAX_ENERGY);
    this.enemyEnergy = drained.enemyEnergy;
    this.playerEnergy = drained.playerEnergy;
  }

  private applyHitPassives(): void {
    this.playerEnergy = passiveHealOnHit(this.character, this.playerEnergy, PLAYER_MAX_ENERGY);
    const stolen = passiveStealOnHit(this.character, this.playerEnergy, this.enemyEnergy, PLAYER_MAX_ENERGY);
    this.playerEnergy = stolen.playerEnergy;
    this.enemyEnergy = stolen.enemyEnergy;
  }

  private drawPlayer(): void {
    this.player.y = this.playerY - jumpLift(this.jumpElapsedMs, JUMP_DURATION_MS, JUMP_HEIGHT);
    this.player.setDepth(this.playerY);

    if (this.attack) {
      this.player.setFillStyle(ATTACK_COLORS[this.attack.kind]);
    } else if (this.jumpElapsedMs !== null) {
      this.player.setFillStyle(POSE_COLORS.jump);
    } else if (this.running) {
      this.player.setFillStyle(POSE_COLORS.run);
    } else {
      this.player.setFillStyle(POSE_COLORS.idle);
    }
  }

  private updateEnemy(delta: number): void {
    if (this.enemyEnergy <= 0) return;

    if (canMove(this.enemyStatus) && !this.isEnemyInRange()) this.moveEnemy(delta);

    const tick = tickEnemyAttack(
      this.enemyAttackElapsedMs,
      delta,
      this.isEnemyInRange() && canAttack(this.enemyStatus),
      ENEMY_ATTACK_INTERVAL_MS,
    );
    this.enemyAttackElapsedMs = tick.elapsedMs;
    if (tick.attacks) {
      this.playerEnergy = applyDamage(this.playerEnergy, incomingDamage(this.character, ENEMY_HIT_DAMAGE));
    }
  }

  private moveEnemy(delta: number): void {
    const step = (moveSpeedFor(this.enemyStatus, ENEMY_SPEED) * delta) / 1000;
    this.enemy.x = moveToward(this.enemy.x, this.player.x, step);
    this.enemy.y = moveToward(this.enemy.y, this.playerY, step);
    this.enemy.setDepth(this.enemy.y);
  }

  private isEnemyInRange(): boolean {
    return isInRange(this.player.x, this.playerY, this.enemy.x, this.enemy.y);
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
