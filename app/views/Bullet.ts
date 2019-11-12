// TODO: rename to whatever tanks shoot out
import {Sprite, Point} from 'pixi.js';

import {events, Events, EventsShoot} from '../Events';
import {Grid, Tile} from '../collections/grid';

import {createSpriteFromTexture, distanceBetweenPoints, pointIsInsideRectangle, toPoint} from '../utils';
import {cameraView} from './CameraView';
import {View} from './View';
import {Tank} from './Tank';
import {Score} from '../models/Score';
import {app} from '../app';

enum BulletSource {
    TANK,
    TOWER
}

let bullets: Bullet[] = [];

class Bullet extends View {
    public container: Sprite;
    private readonly speed: number;
    private readonly initialX: number;
    private readonly initialY: number;
    private readonly vx: number;
    private readonly vy: number;
    private readonly source: BulletSource;
    private readonly range: number;
    private readonly _tank: Tank;
    private _grid: Grid;

    static clear() {
        bullets.forEach(bullet => bullet.destroy(false));
        bullets = [];
    }

    constructor(initial: EventsShoot, source: BulletSource = BulletSource.TANK, speed: number = 0.5) {
        super(0, 0);
        this._grid = Grid.getInstance();
        this._tank = Tank.getInstance();
        this.initialX = initial.x;
        this.initialY = initial.y;
        this.range = Score.getInstance().getLevel().rangeTank;
        this.speed = speed;
        this.container = createSpriteFromTexture(app.loader.resources.BULLET.texture, initial.x, initial.y);
        this.container.anchor.set(0.5, 0.5);
        this.source = source;

        this.vx = Math.cos(initial.trajectory) * this.speed;
        this.vy = Math.sin(initial.trajectory) * this.speed;

        this.tick = this.tick.bind(this);
        events.on(Events.TICK, this.tick);
        bullets.push(this);
    }

    // TODO: create different types of bullets / mixins vs if statements based on source
    tick(delta: number) {
        this.container.x += this.vx * delta;
        this.container.y += this.vy * delta;

        const tile = this.convertPixelToTile(toPoint(this));
        const obstacle = this._grid.getObstacle(tile);
        if (this.source === BulletSource.TANK && this.range < distanceBetweenPoints(new Point(this.initialX, this.initialY), new Point(this.container.x, this.container.y))) {
            this.destroy();
        } else if (!!obstacle && this.source === BulletSource.TANK) {
            this._grid.shoot(tile);
            this.destroy();
        } else if (this.source === BulletSource.TOWER && pointIsInsideRectangle(toPoint(this), this._tank.container)) {
            events.emit(Events.GAME_OVER);
        } else if (!cameraView.doesContain(this.container)) {
            this.destroy();
        }
    }

    destroy(splice = true) {
        events.off(Events.TICK, this.tick);
        this.container.destroy();
        if (splice) {
            bullets.splice(bullets.indexOf(this), 1);
        }
    }

    convertPixelToTile(pixel: Point) {
        return new Tile(Math.floor(pixel.x/Grid.TILE_SIZE), Math.floor(pixel.y/Grid.TILE_SIZE));
    }
}

export {Bullet, BulletSource};
