import { Container, Text } from 'pixi.js';
import { createSprite, getClosestEnemy, moveContainer } from '../utils';
import tankImg from '../images/towerDefense_tile248.png';
import { time } from '../models/time';
import { EVENT, events } from '../events';
import { Piece } from './Piece';
import { Laser } from '../weapons/Laser';

import { grid } from '../models/grid';

class Vehicle extends Piece {
  constructor(team, x, y, speed, health = 400) {
    super();
    this.team = team;
    this._speed = speed;
    this.vx = 0;
    this.vy = 0;
    this._boundingContainer = new Container();
    this._hitContainer = createSprite(tankImg, 0, 0);
    this._boundingContainer.addChild(this._hitContainer);
    this._boundingContainer.x = x;
    this._boundingContainer.y = y;

    this.calculatePath();

    this._health = health;
    const healthText = new Text('' + health, { fill: 0xffffff });
    healthText.anchor.set(0.5, 0.5);
    healthText.x = 0;
    healthText.y = 30;
    this._boundingContainer.addChild(healthText);
    this._healthText = healthText;

    this._laser = new Laser(this, this.team);

    this._destroyed = false;

    this.tick = this.tick.bind(this);
    this.calculatePath = this.calculatePath.bind(this);
    events.on(EVENT.TICK, this.tick);
    events.on(EVENT.TOWER_ADDED, this.calculatePath);
  }

  get health() {
    return this._health;
  }

  set health(health) {
    this._healthText.text = '' + health;
    this._health = health;
  }

  destroy() {
    this._destroyed = true;
    this._laser.destroy();
    events.off(EVENT.TICK, this.tick);
    events.off(EVENT.TOWER_ADDED, this.calculatePath);
    events.emit(EVENT.DESTROYED, {
      class: 'Vehicle',
      instance: this,
      team: this.team,
      ...this.hitCell
    });
    this._boundingContainer.destroy();
  }

  hit() {
    this.health -= 10;
    if (this.health <= 0) {
      this.destroy();
    }
  }

  calculatePath() {
    if (this._destroyed) {
      return;
    }
    const columnAndRow = grid.getColumnAndRow(this.hitCenter);
    this._path = grid.getPathToEnemyKeystoneTower(
      this.team,
      columnAndRow.column,
      columnAndRow.row
    );
    // Sometimes the path might be blocked
    if (this._path && this._path.length) {
      this._movingToward = grid.cellArrayToCellObject(this._path.shift());
    }
  }

  tick() {
    if (this._destroyed) {
      return;
    }
    // debugger;
    const currentCell = grid.getColumnAndRow(this.hitCenter);
    // Stop 1 square away
    if (this._path.length <= 0) {
      this.vx = 0;
      this.vy = 0;
    } else {
      if (grid.cellsAreEqual(currentCell, this._movingToward)) {
        const next = this._path.shift();
        if (next) {
          this._movingToward = grid.cellArrayToCellObject(next);
          this.setVelocityBasedOnPath();
        }
      }
    }
    this.rotation = Math.atan2(this.vy, this.vx);
    moveContainer(
      this._boundingContainer,
      this.vx,
      this.vy,
      time.deltaSinceLastMark()
    );

    this._laser.tick();
    const targetEnemy = getClosestEnemy(this);
    if (targetEnemy) {
      this._laser.tryAndFire(targetEnemy);
    }
  }

  setVelocityBasedOnPath() {
    const destination = grid.getXandY(this._movingToward);
    const dy = destination.y - this.hitCenter.y;
    const dx = destination.x - this.hitCenter.x;
    const theta = Math.atan2(dy, dx);
    const vy = this._speed * Math.sin(theta);
    const vx = this._speed * Math.cos(theta);
    this.vy = vy;
    this.vx = vx;
  }

  set rotation(radians) {
    this._hitContainer.rotation = radians;
  }
}

Vehicle.price = 50;

export { Vehicle };
