import {Bullet} from './Bullet';
import {pointIsInsideRectangle, toPoint} from '../utils';
import {Events, events, EventsShoot} from '../Events';
import {cameraView} from './CameraView';
import {Tank} from './Tank';
import {Tower} from './Tower';

class BulletTower extends Bullet {
    private readonly _tank: Tank;
    private readonly _source: Tower;
    constructor(initial: EventsShoot) {
        super(initial, 0.2);
        this._source = initial.source;
        this._tank = Tank.getInstance();
    }
    // TODO: create different types of bullets / mixins vs if statements based on source
    tick(delta: number) {
        this.container.x += this.vx * delta;
        this.container.y += this.vy * delta;

        const tile = this.convertPixelToTile(toPoint(this));
        const obstacle = this._grid.getObstacle(tile);
        if (pointIsInsideRectangle(toPoint(this), this._tank.container)) {
            events.emit(Events.GAME_OVER);
        } else if (obstacle && obstacle !== this._source) {
            this._grid.shoot(tile);
            this.destroy();
        } else if (!cameraView.doesContain(this.container)) {
            this.destroy();
        }
    }
}

export {BulletTower};
