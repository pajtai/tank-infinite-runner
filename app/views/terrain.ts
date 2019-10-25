import * as grass from '../images/towerDefense_tile162.png';

import { events, Events } from '../events';
import { grid, Grid } from '../models/grid';
import { app } from '../app';
import { Sprite } from 'pixi.js';

class Terrain {
    start() {
        this.gridUpdate = this.gridUpdate.bind(this);
        events.on(Events.GRID_UPDATE, this.gridUpdate);
    }

    gridUpdate() {
        grid.getTileMatrix().forEach((row, rowNumber) => {
            row.forEach((tile, column) => {
                app.stage.addChild(this.createSprite(grass, column * Grid.TILE_SIZE, rowNumber * Grid.TILE_SIZE));
            });
        });
    }

    createSprite(image : any, x: number, y: number) {
        const sprite : Sprite = Sprite.from(image);
        sprite.x = x;
        sprite.y = y;
        return sprite;
    }
}

const terrain = new Terrain();

export { terrain };
