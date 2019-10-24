import { Text } from 'pixi.js';
import { EVENT, events } from '../events';
import { Piece } from './Piece';
import { createTower } from './mixins';

class TowerKeystone extends Piece {
  constructor(team, column, row, health = 1000) {
    super();
    this.team = team;
    createTower(this, column, row);

    this._health = health;
    const healthText = new Text('' + health, { fill: 0xffffff });
    healthText.anchor.set(0.5, 0.5);
    healthText.x = 0;
    healthText.y = 40;
    this._boundingContainer.addChild(healthText);

    this._healthText = healthText;

    this.team = team;
  }

  set health(health) {
    this._health = health;
    this._healthText.text = '' + health;
  }

  get health() {
    return this._health;
  }

  hit() {
    this.health -= 10;
    if (this.health <= 0) {
      events.emit(EVENT.GAME_OVER);
    }
  }

  mousedown() {
    events.emit(EVENT.HIGHLIGHT, {
      team: this.team,
      position: this.hitCenter
    });
  }
}

export { TowerKeystone };
