import {Bullet} from './Bullet';
import {distanceBetweenPoints, pointIsInsideRectangle, toPoint} from '../utils';
import {Point} from 'pixi.js';
import {Rocket} from './Rocket';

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
        } else {
            const rockets = Rocket.getRockets();
            rockets.forEach(rocket => {
                if (pointIsInsideRectangle(new Point(this.container.x, this.container.y), rocket.container)) {
                    rocket.destroy();
                }
            });
        }
    }
}

export {BulletTank};
