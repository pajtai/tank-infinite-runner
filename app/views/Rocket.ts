import {View} from './View';
import {Grid} from '../collections/grid';
import {Tank} from './Tank';
import {createSpriteFromTexture, pointIsInsideRectangle} from '../utils';
import {textures} from '../textures';
import {app} from '../app';
import {Point, Sprite} from 'pixi.js';
import {Events, events} from '../Events';
import {Terrain} from './terrain';

class Rocket extends View {
    public static inFlight: boolean = false;
    private static rockets: Rocket[] = [];

    private readonly _tank: Tank;
    private readonly _speed: number;
    private _launched: boolean;
    private readonly _rocket: Sprite;

    public static getRockets() {
        return Rocket.rockets;
    }

    constructor(column: number, row: number, speed: number = 0.1) {
        const x = column * Grid.TILE_SIZE;
        const y = row * Grid.TILE_SIZE;
        super(x, y);
        Rocket.rockets.push(this);

        // @ts-ignore
        this._rocket = createSpriteFromTexture(app.loader.resources[textures.ROCKET]);
        this._rocket.x += Grid.TILE_SIZE / 2;
        this._rocket.y += Grid.TILE_SIZE / 2;
        this._rocket.anchor.set(0.5, 0.5);
        this._rocket.rotation = Math.PI;

        this.container.addChild(this._rocket);

        this._launched = false;
        this._tank = Tank.getInstance();
        this._speed = speed;

        this.tick = this.tick.bind(this);

        events.on(Events.TICK, this.tick);
    }

    destroy() {
        super.destroy();
        if (this._launched) {
            Rocket.inFlight = false;
        }
        const index = Rocket.rockets.indexOf(this);
        if (index > -1) {
            Rocket.rockets.splice(index, 1);
        }
        events.off(Events.TICK, this.tick);
    }

    hit() {
        this.destroy();
    }

    launch() {
        if (Rocket.inFlight) {
            return;
        }
        Rocket.inFlight = true;
        this._launched = true;
    }

    tick(delta: number) {
        if (!this._launched) {
            return;
        }
        let x = this.container.x + this._rocket.x;
        let y = this.container.y + this._rocket.y;
        const toTank = Math.atan2(this._tank.y - y, this._tank.x - x);
        const cosX = Math.cos(toTank);
        const sinY = Math.sin(toTank);
        const vx = cosX * this._speed;
        const vy = sinY * this._speed;


        this._rocket.rotation = toTank + Math.PI / 2;

        this.container.x += vx * delta;
        this.container.y += vy * delta;

        x = this.container.x + this._rocket.x;// + cosX * Grid.TILE_SIZE / 2;
        y = this.container.y + this._rocket.y;// + sinY * Grid.TILE_SIZE / 2;
        this.addToParent(Terrain.getInstance().terrain);

        if (pointIsInsideRectangle(new Point(x, y), this._tank.container)) {
            events.emit(Events.GAME_OVER);
        }
    }
}

export {Rocket};
