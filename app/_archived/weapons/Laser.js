import { Time } from '../models/time';
import { getDistanceBetweenPoints, popToBack } from '../utils';
import { Graphics } from 'pixi.js';
import { app } from '../app';
import { Team } from '../state/Team';

class Laser {
  constructor(mountedOn, team, range = 264, cooldown = 1000, laserFade = 111) {
    this._mountedOn = mountedOn;
    this.range = range;
    this._color = team === Team.FRIENDLY ? 0x00ff00 : 0xff0000;
    this.cooldown = cooldown;
    this.laserFade = laserFade;
    this.fireTime = new Time();
    this.laserTime = new Time();
  }

  tryAndFire(enemy) {
    if (!this.readyToFire()) {
      return;
    }

    this.laserTime.clear();
    this.fireTime.clear();

    if (
      getDistanceBetweenPoints(this._mountedOn.hitCenter, enemy.hitCenter) >
      this.range
    ) {
      return;
    }

    this.laser = new Graphics();
    this.laser.position.set(
      this._mountedOn.hitCenter.x,
      this._mountedOn.hitCenter.y
    );
    this.laser
      .lineStyle(5, this._color)
      .lineTo(
        enemy.hitCenter.x - this._mountedOn.hitCenter.x,
        enemy.hitCenter.y - this._mountedOn.hitCenter.y
      );
    app.stage.addChild(this.laser);

    // TODO: add a better method here
    // noinspection JSUnresolvedVariable
    app.stage.children = popToBack(app.stage.children)(this.laser);

    enemy.hit();
  }

  tick() {
    this.fireTime.markTime();
    this.laserTime.markTime();
    if (this.readyToFadeLaser() && this.laser) {
      this.laser.destroy();
      this.laser = null;
    }
  }

  readyToFire() {
    return this.fireTime.timeSinceLastClear() > this.cooldown;
  }

  readyToFadeLaser() {
    return this.laserTime.timeSinceLastClear() > this.laserFade;
  }

  destroy() {
    this.laser && this.laser.destroy();
  }
}

export { Laser };
