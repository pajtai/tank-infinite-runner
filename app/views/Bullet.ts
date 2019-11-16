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
import {textures} from '../textures';

enum BulletSource {
    TANK,
    TOWER
}

abstract class Bullet extends View {
    public container: Sprite;

    protected readonly initialX: number;
    protected readonly range: number;
    protected readonly initialY: number;
    protected _grid: Grid;
    protected readonly vx: number;
    protected readonly vy: number;
    protected readonly speed: number;

    constructor(initial: EventsShoot, speed: number = 0.5) {
        super(0, 0);
        this._grid = Grid.getInstance();
        this.initialX = initial.x;
        this.initialY = initial.y;
        this.range = Score.getInstance().getLevel().rangeTank;
        this.speed = speed;
        // @ts-ignore
        this.container = createSpriteFromTexture(app.loader.resources[textures.BULLET], initial.x, initial.y);
        this.container.anchor.set(0.5, 0.5);

        this.vx = Math.cos(initial.trajectory) * this.speed;
        this.vy = Math.sin(initial.trajectory) * this.speed;

        this.tick = this.tick.bind(this);
        this.destroy = this.destroy.bind(this);

        events.on(Events.TICK, this.tick);
        events.on(Events.BULLETS_CLEAR, this.destroy);
    }

    abstract tick(delta: number): void

    destroy() {
        events.off(Events.TICK, this.tick);
        events.off(Events.BULLETS_CLEAR, this.destroy);
        this.container.destroy();
    }

    convertPixelToTile(pixel: Point) {
        return new Tile(Math.floor(pixel.x/Grid.TILE_SIZE), Math.floor(pixel.y/Grid.TILE_SIZE));
    }
}

export {Bullet, BulletSource};
