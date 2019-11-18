import {Grid} from '../collections/grid';
import {View} from './View';
import {createSpriteFromTexture} from '../utils';
import {textures} from '../textures';
import {app} from '../app';
import {Rocket} from './Rocket';

class TowerRocket extends View {
    public readonly rocket: Rocket;

    constructor(column: number, row: number) {
        const x = column * Grid.TILE_SIZE;
        const y = row * Grid.TILE_SIZE;
        // @ts-ignore
        super(x, y, createSpriteFromTexture(app.loader.resources[textures.TOWER_ROCKET]));
        this.rocket = new Rocket(column, row);
    }

    destroy() {
        super.destroy();
        this.rocket.destroy();
    }
}

export {TowerRocket};
