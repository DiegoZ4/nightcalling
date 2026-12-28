import Phaser from 'phaser';
import {
  ATTACK_DURATION_MS,
  ENEMIES_PER_WAVE,
  FIGHTER_HEIGHT,
  FIGHTER_WIDTH,
  GAME_HEIGHT,
  GAME_WIDTH,
  JUMP_DURATION_MS,
  JUMP_HEIGHT,
  LIVES,
  PLAYER_MAX_ENERGY,
  PLAYER_SPEED,
  POWER_MAX,
  POWER_PER_HIT,
  WAVE_END_MARGIN_PX,
  RUN_SPEED,
  SIMULTANEOUS_MS,
} from '../config';
import { applyDamage } from '../game/energy';
import { landHit, startAttack, tickAttack, type Attack } from '../game/attack';
import { attackKindFor, canFirePower, EMPTY_BUFFER, readButtons, speedFor, type ButtonBuffer, type ButtonKind } from '../game/input';
import { jumpLift, stepJump } from '../game/jump';
import { resolveEnergy } from '../game/lives';
import { clamp, isInRange } from '../game/movement';
import { gainPower, spendPower } from '../game/power';
import { clampDepth, depthRange, STAGE_SEQUENCE, stageWidth, tramoStartX, type ZoneId } from '../game/stage';
import {
  enemyDefeated,
  enemyKindsFor,
  isWaveActive,
  maxEnergyFor,
  newVisit,
  pickEnemyKind,
  shouldStartWave,
  spawnPoint,
  startWave,
  type VisitState,
} from '../game/waves';
import { t } from '../i18n';
import type { TextKey } from '../i18n/es';
import { FighterControls, type ControlFrame } from './fighterControls';
import { ATTACK_COLORS, POSE_COLORS } from './fighterColors';
import { Hud } from './Hud';

const GAME_OVER_EVENT = 'game-over';

const ZONE_COLORS: Record<ZoneId, number> = {
  interior: 0xf4c7c3,
  patio: 0xc9d7e8,
  vivero: 0xcdeac0,
  boss: 0xd9c8e8,
};

const ZONE_NAME_KEYS: Record<ZoneId, TextKey> = {
  interior: 'zone.interior',
  patio: 'zone.patio',
  vivero: 'zone.vivero',
  boss: 'zone.boss',
};

const ENEMY_PLACEHOLDER_COLOR = 0xc0392b;
const ESCENARIO_START_X = FIGHTER_WIDTH / 2;
const ENEMY_BAR_WIDTH = 40;

interface Enemy {
  readonly rect: Phaser.GameObjects.Rectangle;
  energy: number;
  readonly maxEnergy: number;
}

export class Escenario1Scene extends Phaser.Scene {
  private controls!: FighterControls;
  private player!: Phaser.GameObjects.Rectangle;
  private enemyBars!: Phaser.GameObjects.Graphics;
  private hud!: Hud;
  private playerY = 0;
  private playerEnergy = PLAYER_MAX_ENERGY;
  private lives = LIVES;
  private power = 0;
  private gameOver = false;
  private jumpElapsedMs: number | null = null;
  private attack: Attack | null = null;
  private buttons: ButtonBuffer = EMPTY_BUFFER;
  private enemies: Enemy[] = [];
  private visits = new Map<number, VisitState>();
  private waveTramo = 0;
  private lockedX: number | null = null;

  constructor() {
    super('Escenario1Scene');
  }

  create(): void {
    const width = stageWidth();
    const range = depthRange();
    this.playerY = (range.minY + range.maxY) / 2;
    this.playerEnergy = PLAYER_MAX_ENERGY;
    this.lives = LIVES;
    this.power = 0;
    this.gameOver = false;
    this.jumpElapsedMs = null;
    this.attack = null;
    this.buttons = EMPTY_BUFFER;
    this.enemies = [];
    this.visits = new Map<number, VisitState>();
    this.waveTramo = 0;
    this.lockedX = null;

    this.cameras.main.setBackgroundColor(0x1a1a24);
    this.cameras.main.setBounds(0, 0, width, GAME_HEIGHT);

    STAGE_SEQUENCE.forEach((tramo, index) => {
      const x = tramoStartX(index);
      this.add
        .rectangle(x, 0, tramo.screens * GAME_WIDTH, GAME_HEIGHT, ZONE_COLORS[tramo.zone])
        .setOrigin(0, 0)
        .setDepth(0);
      this.add
        .text(x + 16, 16, t(ZONE_NAME_KEYS[tramo.zone]), { fontFamily: 'monospace', fontSize: '18px', color: '#222222' })
        .setDepth(1);
    });

    const limits = this.add.graphics().setDepth(2);
    limits.lineStyle(2, 0x222222, 0.6);
    limits.lineBetween(0, range.minY, width, range.minY);
    limits.lineBetween(0, range.maxY, width, range.maxY);

    this.player = this.add
      .rectangle(ESCENARIO_START_X, this.playerY, FIGHTER_WIDTH, FIGHTER_HEIGHT, POSE_COLORS.idle)
      .setOrigin(0.5, 1)
      .setDepth(this.playerY);

    this.controls = new FighterControls(this);

    this.enemyBars = this.add.graphics().setDepth(GAME_HEIGHT);
    this.hud = new Hud(this);
    this.add
      .text(16, GAME_HEIGHT - 28, t('stage.controls'), { fontFamily: 'monospace', fontSize: '14px', color: '#cfcfe0' })
      .setScrollFactor(0)
      .setDepth(GAME_HEIGHT + 1);
  }

  update(time: number, delta: number): void {
    if (this.gameOver) return;

    this.checkWaveStart(this.currentTramoIndex());
    const frame = this.controls.read(time);
    this.movePlayer(frame, delta);
    this.jumpElapsedMs = stepJump(this.jumpElapsedMs, frame.jumpPressed, delta, JUMP_DURATION_MS);
    this.updateAttacks(time, delta, frame);
    this.checkEnergy();
    this.followPlayer();
    this.drawPlayer();
    this.hud.draw({ energy: this.playerEnergy, lives: this.lives, power: this.power, boss: null });
    this.drawEnemyBars();
  }

  private checkEnergy(): void {
    const outcome = resolveEnergy(this.lives, this.playerEnergy, PLAYER_MAX_ENERGY);
    this.lives = outcome.lives;
    this.playerEnergy = outcome.energy;
    if (!outcome.gameOver) return;

    this.gameOver = true;
    this.events.emit(GAME_OVER_EVENT);
  }

  private followPlayer(): void {
    const camera = this.cameras.main;
    let scrollX = camera.scrollX;
    if (this.player.x > scrollX + GAME_WIDTH) scrollX = this.player.x - GAME_WIDTH;
    if (this.player.x < scrollX) scrollX = this.player.x;

    const min = this.lockedX ?? 0;
    const max = this.lockedX ?? stageWidth() - GAME_WIDTH;
    camera.scrollX = clamp(scrollX, min, max);
  }

  private currentTramoIndex(): number {
    let index = 0;
    STAGE_SEQUENCE.forEach((_, i) => {
      if (this.player.x >= tramoStartX(i)) index = i;
    });
    return index;
  }

  private checkWaveStart(index: number): void {
    const tramo = STAGE_SEQUENCE[index];
    if (!tramo.hasWaves) return;

    const visit = this.visits.get(index) ?? newVisit(tramoStartX(index));
    if (!shouldStartWave(visit, this.player.x)) {
      this.visits.set(index, visit);
      return;
    }

    this.visits.set(index, startWave(visit));
    this.waveTramo = index;
    this.lockedX = this.cameras.main.scrollX;
    this.applyCameraBounds();
    this.spawnWave();
  }

  private waveTramoBounds(): { start: number; end: number } {
    const start = tramoStartX(this.waveTramo);
    return { start, end: start + STAGE_SEQUENCE[this.waveTramo].screens * GAME_WIDTH };
  }

  private spawnWave(): void {
    const kinds = enemyKindsFor(STAGE_SEQUENCE[this.waveTramo].zone);
    const lockX = this.lockedX ?? 0;
    const tramo = this.waveTramoBounds();
    const xMin = Math.max(lockX, tramo.start);
    const xMax = Math.min(lockX + GAME_WIDTH, tramo.end);
    for (let i = 0; i < ENEMIES_PER_WAVE; i++) {
      const kind = pickEnemyKind(kinds, Math.random());
      const point = spawnPoint(xMin, xMax, Math.random(), Math.random());
      const rect = this.add
        .rectangle(point.x, point.y, FIGHTER_WIDTH, FIGHTER_HEIGHT, ENEMY_PLACEHOLDER_COLOR)
        .setOrigin(0.5, 1)
        .setDepth(point.y);
      const maxEnergy = maxEnergyFor(kind);
      this.enemies.push({ rect, energy: maxEnergy, maxEnergy });
    }
  }

  private applyCameraBounds(): void {
    const camera = this.cameras.main;
    if (this.lockedX === null) {
      camera.setBounds(0, 0, stageWidth(), GAME_HEIGHT);
    } else {
      camera.setBounds(this.lockedX, 0, GAME_WIDTH, GAME_HEIGHT);
    }
  }

  private playerXBounds(): { min: number; max: number } {
    if (this.lockedX !== null) {
      const tramo = this.waveTramoBounds();
      const waveCap = tramo.end - WAVE_END_MARGIN_PX;
      return {
        min: Math.max(this.lockedX, tramo.start),
        max: Math.min(this.lockedX + GAME_WIDTH, waveCap),
      };
    }
    return { min: 0, max: stageWidth() };
  }

  private movePlayer(frame: ControlFrame, delta: number): void {
    const { dirX, dirY } = frame;
    const seconds = delta / 1000;
    const bounds = this.playerXBounds();

    if (this.attack?.kind === 'jumpAttack') {
      this.player.x = clamp(this.player.x + (dirX || 1) * PLAYER_SPEED * seconds, bounds.min, bounds.max);
    }

    const length = Math.hypot(dirX, dirY);
    if (length === 0) return;

    const speed = speedFor(this.controls.runDirection, dirX, RUN_SPEED, PLAYER_SPEED);
    const step = speed * seconds;
    this.player.x = clamp(this.player.x + (dirX / length) * step, bounds.min, bounds.max);
    this.playerY = clampDepth(this.playerY + (dirY / length) * step);
  }

  private updateAttacks(now: number, delta: number, frame: ControlFrame): void {
    if (this.attack) this.attack = tickAttack(this.attack, delta);

    const pressed: ButtonKind[] = [];
    if (frame.punchPressed) pressed.push('punch');
    if (frame.kickPressed) pressed.push('kick');
    const result = readButtons(this.buttons, pressed, now, SIMULTANEOUS_MS, this.attack !== null);
    this.buttons = result.buffer;

    let kind = attackKindFor(result.start, {
      running: this.controls.running,
      airborne: this.jumpElapsedMs !== null,
    });
    if (kind === null && frame.powerPressed && canFirePower(this.power, POWER_MAX)) {
      kind = 'power';
    }
    const started = startAttack(this.attack, kind, ATTACK_DURATION_MS);
    if (started !== this.attack && started?.kind === 'runAttack') this.controls.stopRun();
    if (started !== this.attack && started?.kind === 'power') this.power = spendPower(this.power, POWER_MAX);
    this.attack = started;

    if (this.attack) this.resolveHits();
  }

  private resolveHits(): void {
    for (const enemy of [...this.enemies]) {
      if (!this.attack) return;
      const inRange = isInRange(this.player.x, this.playerY, enemy.rect.x, enemy.rect.y);
      const hit = landHit(this.attack, inRange, enemy.energy);
      this.attack = hit.attack;
      if (hit.damage > 0) {
        this.power = gainPower(this.power, POWER_MAX, POWER_PER_HIT);
        enemy.energy = applyDamage(enemy.energy, hit.damage);
        if (enemy.energy <= 0) this.onEnemyDefeated(enemy);
      }
    }
  }

  private onEnemyDefeated(enemy: Enemy): void {
    enemy.rect.destroy();
    this.enemies = this.enemies.filter((other) => other !== enemy);

    const visit = this.visits.get(this.waveTramo);
    if (!visit) return;

    const tramoStart = tramoStartX(this.waveTramo);
    const tramoEnd = tramoStart + STAGE_SEQUENCE[this.waveTramo].screens * GAME_WIDTH;
    const next = enemyDefeated(visit, this.player.x, tramoEnd);
    this.visits.set(this.waveTramo, next);
    if (!isWaveActive(next)) {
      this.lockedX = null;
      this.applyCameraBounds();
    }
  }

  private drawPlayer(): void {
    this.player.y = this.playerY - jumpLift(this.jumpElapsedMs, JUMP_DURATION_MS, JUMP_HEIGHT);
    this.player.setDepth(this.playerY);

    if (this.attack) {
      this.player.setFillStyle(ATTACK_COLORS[this.attack.kind]);
    } else if (this.jumpElapsedMs !== null) {
      this.player.setFillStyle(POSE_COLORS.jump);
    } else if (this.controls.running) {
      this.player.setFillStyle(POSE_COLORS.run);
    } else {
      this.player.setFillStyle(POSE_COLORS.idle);
    }
  }

  private drawEnemyBars(): void {
    this.enemyBars.clear();
    for (const enemy of this.enemies) {
      const x = enemy.rect.x - ENEMY_BAR_WIDTH / 2;
      const y = enemy.rect.y - FIGHTER_HEIGHT - 10;
      this.enemyBars.fillStyle(0x000000, 0.6);
      this.enemyBars.fillRect(x, y, ENEMY_BAR_WIDTH, 6);
      this.enemyBars.fillStyle(0xe74c3c, 1);
      this.enemyBars.fillRect(x, y, ENEMY_BAR_WIDTH * clamp(enemy.energy / enemy.maxEnergy, 0, 1), 6);
    }
  }
}
