import Phaser from 'phaser';
import { GAME_HEIGHT, GAME_WIDTH } from './config';
import { Escenario1Scene } from './scenes/Escenario1Scene';
import { StageScene } from './scenes/StageScene';

new Phaser.Game({
  type: Phaser.AUTO,
  width: GAME_WIDTH,
  height: GAME_HEIGHT,
  backgroundColor: '#1a1a24',
  scene: [Escenario1Scene, StageScene],
});
