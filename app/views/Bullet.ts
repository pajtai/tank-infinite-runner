// TODO: rename to whatever tanks shoot out
import {Container, Sprite, Point} from 'pixi.js';

import {events, Events, EventsShoot} from '../events';
import {grid, Grid, Tile} from '../collections/grid';

import * as BULLET from '../images/towerDefense_tile272.png';
import {createSpriteFromImage} from '../utils';
import {cameraView} from "./CameraView";

class Bullet {
    private readonly container: Sprite;
    private readonly speed: number = 0.5;
    private readonly vx: number;
    private readonly vy: number;

    constructor(initial: EventsShoot) {
        this.container = createSpriteFromImage(BULLET, initial.x, initial.y);
        this.container.anchor.set(0.5, 0.5);

        this.vx = Math.cos(initial.trajectory) * this.speed;
        this.vy = Math.sin(initial.trajectory) * this.speed;

        this.tick = this.tick.bind(this);
        events.on(Events.TICK, this.tick);
    }

    tick(delta: number) {
        this.container.x += this.vx * delta;
        this.container.y += this.vy * delta;

        const tile = this.convertPixelToTile(new Point(this.container.x, this.container.y));
        if (!grid.isClear(tile)) {
            grid.shoot(tile);
            this.destroy();
        } else if (!cameraView.doesContain(this.container)) {
            this.destroy();
        }
    }

    destroy() {
        events.off(Events.TICK, this.tick);
        this.container.destroy();
    }

    convertPixelToTile(pixel: Point) {
        return new Tile(Math.floor(pixel.x/Grid.TILE_SIZE), Math.floor(pixel.y/Grid.TILE_SIZE));
    }

    // TODO: mix this method in wherever it appears
    addToParent(parent: Container) {
        parent.addChild(this.container);
    }
}

export {Bullet};
