import {Container, Graphics, Point, Sprite} from 'pixi.js';

import {createSpriteFromTexture} from '../utils';
import {Events, events, EventsShoot} from '../Events';
import {Directions} from '../user-interaction';
import {Grid, Tile} from '../collections/grid';
import {Boundary, cameraView} from './CameraView';
import {Points} from '../models/Points';
import {View} from './View';
import * as bang from '../sounds/270343__littlerobotsoundfactory__shoot-01.wav';
import {Sound} from '../Sound';
import {app} from '../app';

class Tank extends View {
    public readonly hitContainer: Container;
    static _tank: Tank = null;

    private readonly _base: Sprite;
    private readonly _turret: Sprite;
    private _turretRotation = -Math.PI/2;

    private _vx: number = 0;
    private _vy: number = 0;
    private readonly _speed: number = 0.2;
    private sound: any;
    private _grid: Grid;

    static getInstance() {
        if (!Tank._tank) {

            Tank._tank = new Tank(window.innerWidth/2, window.innerHeight/2);
        }
        return Tank._tank;
    }
    constructor(x: number, y: number) {
        super(x, y);
        this._grid = Grid.getInstance();
        this.sound = new Sound(bang);
        this._base = createSpriteFromTexture(app.loader.resources.tankBase.texture, 0, 0);
        this._base.anchor.set(0.5, 0.5);
        this._turret = createSpriteFromTexture(app.loader.resources.tankTurret.texture, 0, 0);
        this._turret.anchor.set(0.5, 0.5);

        this._base.rotation = -Math.PI / 2;
        this.container.addChild(this._base);
        this.container.addChild(this._turret);
        this._turret.rotation = -Math.PI / 2;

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

    movement(direction: Directions) {
        switch (direction) {
            case Directions.GO_LEFT:
                this._vx = -this._speed;
                break;
            case Directions.GO_UP:
                this._vy = -this._speed;
                break;
            case Directions.GO_RIGHT:
                this._vx = this._speed;
                break;
            case Directions.GO_DOWN:
                this._vy = this._speed;
                break;
            case Directions.STOP_LEFT:
                this._vx = 0;
                break;
            case Directions.STOP_UP:
                this._vy = 0;
                break;
            case Directions.STOP_RIGHT:
                this._vx = 0;
                break;
            case Directions.STOP_DOWN:
                this._vy = 0;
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
        if (!this._vx && !this._vy) {
            return;
        }
        this.container.x += (delta * this._vx);
        this.container.y += (delta * this._vy);

        this.container.rotation = Math.atan2(this._vy, this._vx) + Math.PI/2;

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
            !this._grid.isClear(topLeft) ||
            !this._grid.isClear(topRight) ||
            !this._grid.isClear(bottomLeft) ||
            !this._grid.isClear(bottomRight) ||
            offCamera.top ||
            offCamera.right ||
            offCamera.left
        ) {
            this.container.x -= (delta * this._vx);
            this.container.y -= (delta * this._vy);
        }
        this._turret.rotation = this._turretRotation - this.container.rotation;
    }

    convertPixelToTile(pixel: Point) {
        return new Tile(Math.floor(pixel.x / Grid.TILE_SIZE), Math.floor(pixel.y / Grid.TILE_SIZE));
    }

    private shoot(direction: Directions.SHOOT_LEFT | Directions.SHOOT_UP | Directions.SHOOT_RIGHT | Directions.SHOOT_DOWN) {
        this.sound.play();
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

        this._turretRotation = rotation;
        this._turret.rotation = this._turretRotation - this.container.rotation;

        events.emit(Events.SHOT_FROM_TANK, new EventsShoot(this.container.x , this.container.y, rotation - adjust));
        events.emit(Events.SCORE_INCREMENT_POINTS, Points.SHOT_FIRED);
    }
}


export { Tank };
