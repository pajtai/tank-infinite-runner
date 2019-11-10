import {View} from './View';
import {Grid} from '../collections/grid';
import {createSpriteFromTexture} from '../utils';
import {app} from '../app';

class Rock extends View {
    constructor(column:number, row:number) {
        const x = column * Grid.TILE_SIZE;
        const y = row * Grid.TILE_SIZE;
        super(x,y, createSpriteFromTexture(app.loader.resources.ROCK.texture));
    }
}

export {Rock};
