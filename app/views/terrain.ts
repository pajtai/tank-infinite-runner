import * as PATH_UP_RH from '../images/towerDefense_tile023.png';
import * as GRASS from '../images/towerDefense_tile024.png';
import * as PATH_UP_LH from '../images/towerDefense_tile025.png';
import * as PATH_LEFT_TURN_LOWER_BIG from '../images/towerDefense_tile026.png';
import * as PATH_RIGHT_TURN_LOWER_BIG from '../images/towerDefense_tile027.png';
import * as PATH_LEFT_TURN_LOWER_SMALL from '../images/towerDefense_tile002.png';
import * as PATH_RIGHT_TURN_LOWER_SMALL from '../images/towerDefense_tile299.png';

import * as PATH_SIDE_UPPER from '../images/towerDefense_tile047.png';
import * as PATH_SIDE_LOWER from '../images/towerDefense_tile001.png';

import * as PATH_LEFT_TURN_UPPER_BIG from '../images/towerDefense_tile004.png';
import * as PATH_RIGHT_TURN_UPPER_BIG from '../images/towerDefense_tile003.png';
import * as PATH_LEFT_TURN_UPPER_SMALL from '../images/towerDefense_tile046.png';
import * as PATH_RIGHT_TURN_UPPER_SMALL from '../images/towerDefense_tile048.png';

import {events, Events, EventsShoot} from '../events';
import {grid, Grid, TilesPaths} from '../collections/grid';
import {app} from '../app';
import {Container, Text} from 'pixi.js';
import {createSpriteFromImage} from '../utils';
import {tank} from './Tank';
import {cameraView} from './CameraView';
import {Bullet, BulletSource} from './Bullet';
import {Points} from '../models/Points';
import {View} from './View';
import {Rock} from './Rock';

// TODO: this class is too big
class Terrain {
    public readonly terrain: Container;
    private vy: number = 0.04;
    private numRows: number = 0;
    private screenRows: number = 0;

    constructor() {
        this.terrain = new Container();
        this.terrain.x = this.terrain.y = 0;
        app.stage.addChild(this.terrain);

        tank.addToParent(this.terrain);

        this.tick = this.tick.bind(this);
        this.shotFromTank = this.shotFromTank.bind(this);
        this.shotFromTower = this.shotFromTower.bind(this);

        events.on(Events.TICK, this.tick);
        events.on(Events.SHOT_FROM_TANK, this.shotFromTank);
        events.on(Events.SHOT_FROM_TOWER, this.shotFromTower);
    }

    start() {
        this.gridInitialized = this.gridInitialized.bind(this);
        events.on(Events.GRID_INITIALIZED, this.gridInitialized);
    }

    gridInitialized() {
        grid.getTileMatrix().forEach((row, rowNumber) => {
            this.numRows += 1;
            this.screenRows += 1;
            row.forEach((tile, column) => this.addTileToTerrain(tile, column, rowNumber));
            const obstacles: View[] = grid.getObstaclesRowArray(rowNumber);
            obstacles.forEach((tile) => this.addObstacleToTerrain(tile));
        });

        const text = new Text('Arrow keys move.\na, w, s, d shoots.', {fill: 0xFF8811, fontFamily: 'Helvetica', fontSize: '30px'});
        text.anchor.set(0.5, 0);
        text.x = window.innerWidth / 2;
        text.y = 0;
        this.terrain.addChild(text);
    }

    addTileToTerrain(tile: TilesPaths, column: number, rowNumber: number) {
        let pattern: TilesPaths = null;
        switch (tile) {
            case TilesPaths.PATH_UP_LH:
                pattern = PATH_UP_LH;
                break;
            case TilesPaths.PATH_UP_RH:
                pattern = PATH_UP_RH;
                break;
            case TilesPaths.PATH_LEFT_TURN_LOWER_BIG:
                pattern = PATH_LEFT_TURN_LOWER_BIG;
                break;
            case TilesPaths.PATH_LEFT_TURN_LOWER_SMALL:
                pattern = PATH_LEFT_TURN_LOWER_SMALL;
                break;
            case TilesPaths.PATH_RIGHT_TURN_LOWER_BIG:
                pattern = PATH_RIGHT_TURN_LOWER_BIG;
                break;
            case TilesPaths.PATH_RIGHT_TURN_LOWER_SMALL:
                pattern = PATH_RIGHT_TURN_LOWER_SMALL;
                break;
            case TilesPaths.PATH_LEFT_TURN_UPPER_BIG:
                pattern = PATH_LEFT_TURN_UPPER_BIG;
                break;
            case TilesPaths.PATH_LEFT_TURN_UPPER_SMALL:
                pattern = PATH_LEFT_TURN_UPPER_SMALL;
                break;
            case TilesPaths.PATH_RIGHT_TURN_UPPER_BIG:
                pattern = PATH_RIGHT_TURN_UPPER_BIG;
                break;
            case TilesPaths.PATH_RIGHT_TURN_UPPER_SMALL:
                pattern = PATH_RIGHT_TURN_UPPER_SMALL;
                break;
            case TilesPaths.PATH_SIDE_LOWER:
                pattern = PATH_SIDE_LOWER;
                break;
            case TilesPaths.PATH_SIDE_UPPER:
                pattern = PATH_SIDE_UPPER;
                break;
            default:
                pattern = GRASS;
                break;
        }
        // TODO: add column / row conversion to pixels as a utility
        this.terrain.addChild(createSpriteFromImage(pattern, column * Grid.TILE_SIZE, rowNumber * Grid.TILE_SIZE));
    }

    addObstacleToTerrain(tile: View) {
        if (!tile) {
            return;
        }
        tile.addToParent(this.terrain);
    }

    tick(delta: number) {
        this.terrain.y += (delta * this.vy);
        cameraView.updateTopBoundary(-this.terrain.y);
        if (this.terrain.y > (this.numRows - this.screenRows) * Grid.TILE_SIZE) {
            this.numRows += 1;
            events.emit(Events.SCORE_INCREMENT_POINTS, Points.NEW_ROW_ADDED);
            events.emit(Events.SCORE_INCREMENT_MILES, Points.MILES_PER_ROW);
            const rowNumber = this.screenRows - this.numRows;
            const row = grid.getPathsRow(rowNumber);
            row.forEach((tile, column) => this.addTileToTerrain(tile, column, rowNumber));
            const obstacles: View[] = grid.getObstaclesRowArray(rowNumber);
            obstacles.forEach((tile) => this.addObstacleToTerrain(tile));
            // Make sure tank show up on top
            tank.removeFromParent(this.terrain);
            tank.addToParent(this.terrain);
            // TODO: destroy all paths
            const lastRow = grid.getObstaclesRowArray(rowNumber + this.screenRows);
            lastRow.forEach(obstacle => {
                if (obstacle !== null && !(obstacle instanceof Rock)) {
                    console.log(obstacle, 'hit');
                    events.emit(Events.GAME_OVER);
                }
            });
        }
    }

    shotFromTank(initial: EventsShoot) {
        const bullet = new Bullet(initial);
        bullet.addToParent(this.terrain);
    }

    shotFromTower(initial: EventsShoot) {
        const bullet = new Bullet(initial, BulletSource.TOWER, 0.2);
        bullet.addToParent(this.terrain);
    }
}

const terrain = new Terrain();

export { terrain };
