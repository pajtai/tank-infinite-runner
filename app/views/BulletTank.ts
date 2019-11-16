import {Bullet} from './Bullet';
import {distanceBetweenPoints, toPoint} from '../utils';
import {Point} from 'pixi.js';

class BulletTank extends Bullet {
    tick(delta: number) {
        this.container.x += this.vx * delta;
        this.container.y += this.vy * delta;

        const tile = this.convertPixelToTile(toPoint(this));
        const obstacle = this._grid.getObstacle(tile);
        if (this.range < distanceBetweenPoints(new Point(this.initialX, this.initialY), new Point(this.container.x, this.container.y))) {
            this.destroy();
        } else if (obstacle) {
            this._grid.shoot(tile);
            this.destroy();
        }
    }
}

export {BulletTank};
