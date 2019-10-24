import { Text } from 'pixi.js';
import { Piece } from '../pieces-players/Piece';

class Health extends Piece {
  constructor(health) {
    super();
    this._health = health;
    const healthText = new Text('' + health, { fill: 0xffffff });
    healthText.anchor.set(0.5, 0.5);
    healthText.x = 0;
    healthText.y = 50;
    this._healthText = healthText;
    this._boundingCotainer = this._hitContainer = healthText;
  }

  get health() {
    return this._health;
  }

  set health(health) {
    this._healthText.text = '' + health;
    this._health = health;
  }
}

export { Health };
