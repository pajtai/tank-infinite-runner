import {Container, Sprite} from 'pixi.js';

import {createSpriteFromTexture, distanceBetweenPoints, toPoint} from '../utils';
import {View} from './View';
import {Grid} from '../collections/grid';
import {Tank} from './Tank';
import {Events, events, EventsShoot} from '../Events';
import {Score} from '../models/Score';
import {Level} from '../models/Levels';
import {app} from '../app';
import {textures} from '../textures';

class Tower extends View {
    public readonly container: Container;

    private readonly _base: Sprite;
    private readonly _turret: Sprite;
    private readonly damage: number;
    private readonly range: number;
    private readonly fireRate: number;
    private readonly _tank: Tank;
    private health: number;

    constructor(column: number, row: number) {
        const x = column * Grid.TILE_SIZE;
        const y = row * Grid.TILE_SIZE;
        super(x, y);
        this._tank = Tank.getInstance();

        const level: Level = Score.getInstance().getLevel();
        this.range = level.rangeTower;
        this.health = level.healthTower;
        this.damage = level.damageBullet;
        this.fireRate = level.fireRateTower;

        // @ts-ignore
        this._base = createSpriteFromTexture(app.loader.resources[textures.TOWER_BASE]);
        // @ts-ignore
        this._turret = createSpriteFromTexture(app.loader.resources[textures.TOWER_TURRET]);
        this._turret.x = Grid.TILE_SIZE/2;
        this._turret.y = Grid.TILE_SIZE/2;
        this._turret.anchor.set(0.5, 0.5);

        this.container.addChild(this._base);
        this.container.addChild(this._turret);
        this.container.x = x;
        this.container.y = y;

        this.tick = this.tick.bind(this);
        events.on(Events.TICK, this.tick);
    }

    hit() {
        this.health -= this.damage;
        return this.health;
    }

    destroy() {
        super.destroy();
        events.off(Events.TICK, this.tick);
    }

    tick() {
        const distanceToTank = distanceBetweenPoints(toPoint(this), toPoint(this._tank));
        if (distanceToTank <= this.range) {
            const toTank = Math.atan2(this._tank.y - this.y, this._tank.x - this.x);
            this._turret.rotation = toTank + Math.PI/2;
            if (Math.random() < this.fireRate) {
                this.shoot(toTank);
            }
        }
    }

    private shoot(direction: number) {
        events.emit(Events.SHOT_FROM_TOWER, new EventsShoot(this.x + Grid.TILE_SIZE/2, this.y + Grid.TILE_SIZE/2, direction, this));
    }
}

export {Tower};
