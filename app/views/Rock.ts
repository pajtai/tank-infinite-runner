import {View} from './View';
import {Grid} from '../collections/grid';
import {createSpriteFromTexture} from '../utils';
import {app} from '../app';
import {textures} from '../textures';

class Rock extends View {
    constructor(column:number, row:number) {
        const x = column * Grid.TILE_SIZE;
        const y = row * Grid.TILE_SIZE;
        // @ts-ignore
        super(x,y, createSpriteFromTexture(app.loader.resources[textures.ROCK]));
    }
}

export {Rock};
