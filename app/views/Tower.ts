import {Container, Sprite} from 'pixi.js';

import * as base from '../images/towerDefense_tile181.png';
import * as turret from '../images/towerDefense_tile249.png';
import {createSpriteFromImage} from '../utils';
import {View} from './View';
import {Grid} from '../collections/grid';

class Tower extends View {
    public readonly container: Container;

    private readonly _base: Sprite;
    private readonly _turret: Sprite;
    private readonly damage: number;
    private health: number;

    constructor(column: number, row: number) {
        const x = column * Grid.TILE_SIZE;
        const y = row * Grid.TILE_SIZE;
        super(x, y);

        this.health = 100;
        this.damage = 25;

        this._base = createSpriteFromImage(base);
        this._turret = createSpriteFromImage(turret);

        this.container.addChild(this._base);
        this.container.addChild(this._turret);
        this.container.x = x;
        this.container.y = y;
    }

    hit() {
        this.health -= this.damage;
        return this.health;
    }
}

export {Tower};
