import {View} from './View';
import {Grid} from '../collections/grid';
import {Tank} from './Tank';
import {createSpriteFromTexture} from '../utils';
import {textures} from '../textures';
import {app} from '../app';

class Rocket extends View {
    private readonly _tank: Tank;
    constructor(column: number, row: number) {
        const x = column * Grid.TILE_SIZE;
        const y = row * Grid.TILE_SIZE;
        // @ts-ignore
        super(x, y, createSpriteFromTexture(app.loader.resources[textures.ROCKET]));

        this._tank = Tank.getInstance();
    }
}

export {Rocket};
