import { createSprite, getClosestEnemy } from '../utils';
import { Container } from 'pixi.js';
import towerImgFriendly from '../images/towerDefense_tile249.png';
import towerImgEnemy from '../images/towerDefense_tile250.png';

import { events, EVENT } from '../events';
import { Piece } from './Piece';
import { Laser } from '../weapons/Laser';

import { grid } from '../models/grid';
import { Health } from '../pieces-misc/Health';

class Tower extends Piece {
  constructor(team, column, row, health = 500) {
    super();

    this._boundingContainer = new Container();
    this._boundingContainer.x = grid.getX(column);
    this._boundingContainer.y = grid.getY(row);

    this._health = new Health(health);
    this._boundingContainer.addChild(this._health._boundingCotainer);

    this.mousedown = this.mousedown.bind(this);
    this._hitContainer = createSprite(
      team === 0 ? towerImgFriendly : towerImgEnemy
    );
    this._hitContainer.interactive = true;
    this._hitContainer.on(EVENT.MOUSEDOWN, this.mousedown);
    this._boundingContainer.addChild(this._hitContainer);

    this._destroyed = false;
    this.team = team;

    this._laser = new Laser(this, this.team);
    this.online = false;

    this.tick = this.tick.bind(this);
    events.on(EVENT.TICK, this.tick);
  }

  hit() {
    this._health.health -= 10;
    if (this._health.health <= 0) {
      console.log('tower destroyed');
      this.destroy();
    }
  }

  destroy() {
    this._destroyed = true;
    this._laser.destroy();
    events.off(EVENT.TICK, this.tick);
    events.off(EVENT.MOUSEDOWN, this.mousedown);
    events.emit(EVENT.DESTROYED, {
      class: 'Tower',
      instance: this,
      team: this.team,
      ...this.hitCell
    });
    this._boundingContainer.destroy();
  }

  rotateToEnemy(enemy) {
    this.rotate(
      Math.atan2(
        enemy.hitRectangle.y - this.hitRectangle.y,
        enemy.hitRectangle.x - this.hitRectangle.x
      ) +
        Math.PI / 2
    );
  }

  rotate(radians) {
    this._hitContainer.rotation = radians;
  }

  tick() {
    if (this._destroyed) {
      return;
    }
    this.online = true;
    this._laser.tick();
    const targetEnemy = getClosestEnemy(this);
    if (targetEnemy) {
      this.rotateToEnemy(targetEnemy);
      this._laser.tryAndFire(targetEnemy);
    }
  }

  mousedown() {
    if (!this.online || this._destroyed) {
      return;
    }
    events.emit(EVENT.HIGHLIGHT, {
      position: this.hitCenter,
      team: this.team
    });
  }
}

Tower.price = 100;

export { Tower };
