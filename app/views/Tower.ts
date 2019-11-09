import {Container, Sprite} from 'pixi.js';

import * as towerBase from '../images/towerDefense_tile181.png';
import * as towerTurret from '../images/towerDefense_tile249.png';
import {createSpriteFromImage, distanceBetweenPoints, toPoint} from '../utils';
import {View} from './View';
import {Grid} from '../collections/grid';
import {tank} from './Tank';
import {Events, events, EventsShoot} from '../events';
import {score} from '../models/Score';
import {Level} from '../models/Levels';

class Tower extends View {
    public readonly container: Container;

    private readonly _base: Sprite;
    private readonly _turret: Sprite;
    private readonly damage: number;
    private readonly range: number;
    private readonly fireRate: number;
    private health: number;

    constructor(column: number, row: number) {
        const x = column * Grid.TILE_SIZE;
        const y = row * Grid.TILE_SIZE;
        super(x, y);

        const level: Level = score.getLevel();
        this.range = level.rangeTower;
        this.health = level.healthTower;
        this.damage = level.damageBullet;
        this.fireRate = level.fireRateTower;

        this._base = createSpriteFromImage(towerBase);
        this._turret = createSpriteFromImage(towerTurret);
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
        const distanceToTank = distanceBetweenPoints(toPoint(this), toPoint(tank));
        if (distanceToTank <= this.range) {
            const toTank = Math.atan2(tank.y - this.y, tank.x - this.x);
            this._turret.rotation = toTank + Math.PI/2;
            if (Math.random() < this.fireRate) {
                this.shoot(toTank);
            }
        }
    }

    private shoot(direction: number) {
        events.emit(Events.SHOT_FROM_TOWER, new EventsShoot(this.x, this.y, direction));
    }
}

export {Tower};
