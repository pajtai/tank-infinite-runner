import {Container, Graphics, Point, Sprite} from 'pixi.js';

import * as base from '../images/towerDefense_tile269.png';
import * as turret from '../images/towerDefense_tile292.png';
import {createSpriteFromImage} from '../utils';
import {Events, events, EventsShoot} from '../events';
import {Directions} from '../user-interaction';
import {grid, Grid, Tile} from '../collections/grid';
import {Boundary, cameraView} from './CameraView';
import {Points} from '../models/Points';

class Tank {
    public readonly container: Container;
    public readonly hitContainer: Container;

    private readonly base: Sprite;
    private readonly turret: Sprite;
    private turretRotation = -Math.PI/2;

    private vx: number = 0;
    private vy: number = 0;
    private readonly speed: number = 0.2;

    constructor(x: number, y: number) {
        this.container = new Container();
        this.container.x = x;
        this.container.y = y;

        this.base = createSpriteFromImage(base, 0, 0);
        this.base.anchor.set(0.5, 0.5);
        this.turret = createSpriteFromImage(turret, 0, 0);
        this.turret.anchor.set(0.5, 0.5);

        this.base.rotation = -Math.PI / 2;
        this.container.addChild(this.base);
        this.container.addChild(this.turret);
        this.turret.rotation = -Math.PI / 2;

        const square = new Graphics();
        square
            .moveTo(0, 0)
            .beginFill(0xafffaf, 0)
            .drawRect(-25, -16, 40, 26);
        square.x = 0;
        square.y = 0;
        this.hitContainer = square;
        this.container.addChild(square);

        this.movement = this.movement.bind(this);
        this.tick = this.tick.bind(this);

        events.on(Events.MOVEMENT, this.movement);
        events.on(Events.TICK, this.tick);
    }

    addToParent(parent: Container) {
        parent.addChild(this.container);
    }

    removeFromParent(parent: Container) {
        parent.removeChild(this.container);
    }

    movement(direction: Directions) {
        switch (direction) {
            case Directions.GO_LEFT:
                this.vx = -this.speed;
                break;
            case Directions.GO_UP:
                this.vy = -this.speed;
                break;
            case Directions.GO_RIGHT:
                this.vx = this.speed;
                break;
            case Directions.GO_DOWN:
                this.vy = this.speed;
                break;
            case Directions.STOP_LEFT:
                this.vx = 0;
                break;
            case Directions.STOP_UP:
                this.vy = 0;
                break;
            case Directions.STOP_RIGHT:
                this.vx = 0;
                break;
            case Directions.STOP_DOWN:
                this.vy = 0;
                break;
            case Directions.SHOOT_UP:
            case Directions.SHOOT_RIGHT:
            case Directions.SHOOT_DOWN:
            case Directions.SHOOT_LEFT:
                this.shoot(direction);
                break;
        }
    }

    tick(delta: number) {
        /**
         *      -1.5
         *       |
         * 3.14 - - 0
         *       |
         *      1.5
         */
        let offCamera: Boundary = cameraView.offCamera(this.container);
        if (offCamera.bottom) {
            events.emit(Events.GAME_OVER);
        }
        if (!this.vx && !this.vy) {
            return;
        }
        this.container.x += (delta * this.vx);
        this.container.y += (delta * this.vy);

        this.container.rotation = Math.atan2(this.vy, this.vx) + Math.PI/2;

        const x = this.hitContainer.x + this.container.x;
        const y = this.hitContainer.y + this.container.y;
        const hw = this.hitContainer.height/2;
        const hh = this.hitContainer.width/2;

        offCamera = cameraView.offCamera(this.container);
        const topLeft: Tile = this.convertPixelToTile(new Point(x - hw, y - hh));
        const topRight: Tile = this.convertPixelToTile(new Point(x + hw, y - hh));
        const bottomLeft: Tile = this.convertPixelToTile(new Point(x - hw, y + hh));
        const bottomRight: Tile = this.convertPixelToTile(new Point(x + hw, y + hh));
        if (
            !grid.isClear(topLeft) ||
            !grid.isClear(topRight) ||
            !grid.isClear(bottomLeft) ||
            !grid.isClear(bottomRight) ||
            offCamera.top ||
            offCamera.right ||
            offCamera.left
        ) {
            this.container.x -= (delta * this.vx);
            this.container.y -= (delta * this.vy);
        }
        this.turret.rotation = this.turretRotation - this.container.rotation;
    }

    convertPixelToTile(pixel: Point) {
        return new Tile(Math.floor(pixel.x / Grid.TILE_SIZE), Math.floor(pixel.y / Grid.TILE_SIZE));
    }

    private shoot(direction: Directions.SHOOT_LEFT | Directions.SHOOT_UP | Directions.SHOOT_RIGHT | Directions.SHOOT_DOWN) {
       let rotation = 0;
       const adjust = 0;
       switch (direction) {
           case Directions.SHOOT_UP:
                rotation = -Math.PI / 2 + adjust;
                break;
           case Directions.SHOOT_RIGHT:
                rotation = adjust;
                break;
           case Directions.SHOOT_DOWN:
                rotation = Math.PI / 2 + adjust;
                break;
           case Directions.SHOOT_LEFT:
                rotation = Math.PI + adjust;
                break;
       }

       this.turretRotation = rotation;
       this.turret.rotation = this.turretRotation - this.container.rotation;

       events.emit(Events.SHOOT, new EventsShoot(this.container.x , this.container.y, rotation - adjust));
       events.emit(Events.SCORE_INCREMENT_POINTS, Points.SHOT_FIRED);
    }
}

const tank = new Tank(64, 600);

export { tank };
