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

    constructor(column: number, row: number) {
        const x = column * Grid.TILE_SIZE;
        const y = row * Grid.TILE_SIZE;
        super(x, y);
        this._base = createSpriteFromImage(base);
        this._turret = createSpriteFromImage(turret);

        this._base.anchor.set(0.5, 0.5);
        this._turret.anchor.set(0.5, 0.5);

        this.container.addChild(this._base);
        this.container.addChild(this._turret);
        this.container.x = x;
        this.container.y = y;
    }
}

export {Tower};
