import {Container, Graphics, Point, Sprite} from 'pixi.js';

import {createSpriteFromTexture, isLeftOf} from '../utils';
import {Events, events, EventsShoot} from '../Events';
import {Movement} from '../controllers/UserInteraction';
import {Grid, Tile} from '../collections/grid';
import {Boundary, cameraView} from './CameraView';
import {View} from './View';
import * as bang from '../sounds/270343__littlerobotsoundfactory__shoot-01.wav';
import {Sound} from '../Sound';
import {app} from '../app';
import {Time} from '../models/Time';
import {textures} from '../textures';
import {Terrain} from './terrain';

class Tank extends View {
    static _tank: Tank = null;

    private readonly _base: Sprite;
    private readonly _turret: Sprite;
    private _turretRotation = -Math.PI/2;

    private _vx: number = 0;
    private _vy: number = 0;
    private hitWidth = 36;
    private hitHeight = 54;
    private _shooting: Movement = {x: 0, y: 0, force: 0};
    private readonly _speed: number = 0.2;
    private sound: any;
    private _grid: Grid;
    private _coolOff: number = 100;
    private _lastFire: Time = new Time();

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
        // @ts-ignore
        this._base = createSpriteFromTexture(app.loader.resources[textures.TANK_BASE], 0, 0);
        this._base.anchor.set(0.5, 0.5);
        // @ts-ignore
        this._turret = createSpriteFromTexture(app.loader.resources[textures.TANK_TURRET], 0, 0);
        this._turret.anchor.set(0.5, 0.5);
        this._lastFire.markTime();

        this._base.rotation = -Math.PI / 2;
        this.container.addChild(this._base);
        this.container.addChild(this._turret);
        this._turret.rotation = -Math.PI / 2;

        this.tankMove = this.tankMove.bind(this);
        this.shoot = this.shoot.bind(this);
        this.tick = this.tick.bind(this);

        this.addHitContainer();
        events.on(Events.TANK_MOVE, this.tankMove);
        events.on(Events.TANK_SHOOT, this.shoot);
        events.on(Events.TICK, this.tick);
    }

    get topLeftGlobal(): Point {
        const x = this.x - (this.hitWidth / 2) * Math.cos(this.rotation) + (this.hitHeight / 2) * Math.sin(this.rotation);
        const y = this.y - (this.hitWidth / 2) * Math.sin(this.rotation) - (this.hitHeight / 2) * Math.cos(this.rotation);
        return new Point(x, y);
    }

    get topRightGlobal(): Point {
        const x = this.x + (this.hitWidth / 2) * Math.cos(this.rotation) + (this.hitHeight / 2) * Math.sin(this.rotation);
        const y = this.y + (this.hitWidth / 2) * Math.sin(this.rotation) - (this.hitHeight / 2) * Math.cos(this.rotation);
        return new Point(x, y);
    }

    get bottomLeftGlobal(): Point {
        const x = this.x - (this.hitWidth / 2) * Math.cos(this.rotation) - (this.hitHeight / 2) * Math.sin(this.rotation);
        const y = this.y - (this.hitWidth / 2) * Math.sin(this.rotation) + (this.hitHeight / 2) * Math.cos(this.rotation);
        return new Point(x, y);
    }

    get bottomRightGlobal(): Point {
        const x = this.x + (this.hitWidth / 2) * Math.cos(this.rotation) - (this.hitHeight / 2) * Math.sin(this.rotation);
        const y = this.y + (this.hitWidth / 2) * Math.sin(this.rotation) + (this.hitHeight / 2) * Math.cos(this.rotation);
        return new Point(x, y);
    }

    isHit(hit: Point) {
        return isLeftOf(this.topLeftGlobal, this.topRightGlobal, hit) &&
            isLeftOf(this.topRightGlobal, this.bottomRightGlobal, hit) &&
            isLeftOf(this.bottomRightGlobal, this.bottomLeftGlobal, hit) &&
            isLeftOf(this.bottomLeftGlobal, this.topLeftGlobal, hit);
    }

    addHitContainer() {
        if (this.hitContainer) {
            this.hitContainer.destroy();
        }
        const tl = this.topLeftGlobal;
        const tr = this.topRightGlobal
        const br = this.bottomRightGlobal;
        const bl = this.bottomLeftGlobal;
        const square = new Graphics();
        square
            .moveTo(0, 0)
            .beginFill(0xff0000, 0.7)
            .drawCircle(tl.x, tl.y, 2)
            .drawCircle(tr.x, tr.y, 2)
            .drawCircle(bl.x, bl.y, 2)
            .drawCircle(br.x, br.y, 2);
        square.x = 0;
        square.y = 0;
        this.hitContainer = square;
    }

    tankMove(direction: Movement) {
        const theta = Math.atan2(direction.y, direction.x);
        this._vx = Math.cos(theta) * this._speed * Math.min(1, direction.force);
        this._vy = Math.sin(theta) * this._speed * Math.min(1, direction.force);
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
        this.tryAndShoot();
        if (!this._vx && !this._vy) {
            // this.addHitContainer();
            // Terrain.getInstance().terrain.addChild(this.hitContainer);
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
        // this.addHitContainer();
        // Terrain.getInstance().terrain.addChild(this.hitContainer);
        this._turret.rotation = this._turretRotation - this.container.rotation;
    }

    convertPixelToTile(pixel: Point) {
        return new Tile(Math.floor(pixel.x / Grid.TILE_SIZE), Math.floor(pixel.y / Grid.TILE_SIZE));
    }

    private shoot(shot: Movement) {
        this._shooting = shot;
   }

   private tryAndShoot() {
       this._lastFire.markTime();
       if (this._lastFire.timeSinceLastClear() < this._coolOff) {
           return;
       }
       if (!this._shooting.force) {
        return;
       }
       this._lastFire.clear();
       this.sound.play();
       let rotation = Math.atan2(this._shooting.y, this._shooting.x);

       this._turretRotation = rotation;
       this._turret.rotation = this._turretRotation - this.container.rotation;

       events.emit(Events.SHOT_FROM_TANK, new EventsShoot(this.container.x , this.container.y, rotation));
   }
}


export { Tank };
