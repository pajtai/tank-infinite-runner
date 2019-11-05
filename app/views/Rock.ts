import * as ROCK from '../images/towerDefense_tile136.png';
import {View} from './View';
import {Grid} from '../collections/grid';
import {createSpriteFromImage} from '../utils';

class Rock extends View {
    constructor(column:number, row:number) {
        const x = column * Grid.TILE_SIZE;
        const y = row * Grid.TILE_SIZE;
        super(x,y, createSpriteFromImage(ROCK));
    }
}

export {Rock};
