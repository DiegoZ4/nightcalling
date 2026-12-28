import Phaser from 'phaser';
import { DOUBLE_TAP_MS } from '../config';
import { isDoubleTap } from '../game/input';

export interface ControlFrame {
  readonly dirX: number;
  readonly dirY: number;
  readonly punchPressed: boolean;
  readonly kickPressed: boolean;
  readonly jumpPressed: boolean;
  readonly powerPressed: boolean;
}

export class FighterControls {
  private readonly cursors: Phaser.Types.Input.Keyboard.CursorKeys;
  private readonly punchKey: Phaser.Input.Keyboard.Key;
  private readonly kickKey: Phaser.Input.Keyboard.Key;
  private readonly jumpKey: Phaser.Input.Keyboard.Key;
  private readonly powerKey: Phaser.Input.Keyboard.Key;
  private rightTapAt: number | null = null;
  private leftTapAt: number | null = null;
  private _runDirection: -1 | 0 | 1 = 0;

  constructor(scene: Phaser.Scene) {
    const keyboard = scene.input.keyboard;
    if (!keyboard) throw new Error('Teclado no disponible');
    this.cursors = keyboard.createCursorKeys();
    this.punchKey = keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.A);
    this.kickKey = keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.S);
    this.jumpKey = keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.D);
    this.powerKey = keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.SPACE);
  }

  get runDirection(): -1 | 0 | 1 {
    return this._runDirection;
  }

  get running(): boolean {
    return this._runDirection !== 0;
  }

  stopRun(): void {
    this._runDirection = 0;
  }

  read(now: number): ControlFrame {
    this.updateRun(now);

    let dirX = 0;
    let dirY = 0;
    if (this.cursors.left.isDown) dirX -= 1;
    if (this.cursors.right.isDown) dirX += 1;
    if (this.cursors.up.isDown) dirY -= 1;
    if (this.cursors.down.isDown) dirY += 1;

    return {
      dirX,
      dirY,
      punchPressed: Phaser.Input.Keyboard.JustDown(this.punchKey),
      kickPressed: Phaser.Input.Keyboard.JustDown(this.kickKey),
      jumpPressed: Phaser.Input.Keyboard.JustDown(this.jumpKey),
      powerPressed: Phaser.Input.Keyboard.JustDown(this.powerKey),
    };
  }

  private updateRun(now: number): void {
    if (Phaser.Input.Keyboard.JustDown(this.cursors.right)) {
      if (isDoubleTap(this.rightTapAt, now, DOUBLE_TAP_MS)) this._runDirection = 1;
      this.rightTapAt = now;
    }
    if (Phaser.Input.Keyboard.JustDown(this.cursors.left)) {
      if (isDoubleTap(this.leftTapAt, now, DOUBLE_TAP_MS)) this._runDirection = -1;
      this.leftTapAt = now;
    }
    if (this._runDirection === 1 && !this.cursors.right.isDown) this._runDirection = 0;
    if (this._runDirection === -1 && !this.cursors.left.isDown) this._runDirection = 0;
  }
}
