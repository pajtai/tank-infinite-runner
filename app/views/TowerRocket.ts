import {Grid} from '../collections/grid';
import {View} from './View';
import {createSpriteFromTexture, distanceBetweenPoints, toPoint} from '../utils';
import {textures} from '../textures';
import {app} from '../app';
import {Rocket} from './Rocket';
import {Events, events} from '../Events';
import {Tank} from './Tank';
import {Level} from '../models/Levels';
import {Score} from '../models/Score';

class TowerRocket extends View {
    public readonly rocket: Rocket;
    private readonly _tank: Tank;
    private readonly range: number;
    private readonly damage: number;
    private health: number;

    constructor(column: number, row: number) {
        const x = column * Grid.TILE_SIZE;
        const y = row * Grid.TILE_SIZE;
        // @ts-ignore
        super(x, y, createSpriteFromTexture(app.loader.resources[textures.TOWER_ROCKET]));
        this.rocket = new Rocket(column, row);
        this.tick = this.tick.bind(this);
        this._tank = Tank.getInstance();
        const level: Level = Score.getInstance().getLevel();
        this.range = level.rangeTower;
        this.health = level.healthTower;
        this.damage = level.damageBullet;

        events.on(Events.TICK, this.tick);
    }

    launchRocket() {
        this.rocket.launch();
    }

    destroy() {
        super.destroy();
        events.off(Events.TICK, this.tick);
        if (!this.rocket.isFlying()) {
            this.rocket.destroy();
        }
    }

    tick() {
        const distanceToTank = distanceBetweenPoints(toPoint(this), toPoint(this._tank));
        if (distanceToTank <= this.range) {
            this.launchRocket();
        }
    }

    hit() {
        this.health -= this.damage;
        return this.health;
    }

}

export {TowerRocket};
