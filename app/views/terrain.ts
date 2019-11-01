import * as PATH_UP_RH from '../images/towerDefense_tile023.png';
import * as GRASS from '../images/towerDefense_tile024.png';
import * as ROCK from '../images/towerDefense_tile136.png';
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
import {grid, Grid, Tile, TilesObstacles, TilesPaths} from '../collections/grid';
import {app} from '../app';
import {Container, Text} from 'pixi.js';
import {createSpriteFromImage} from '../utils';
import {Tank} from './Tank';
import {cameraView} from './CameraView';
import {Bullet} from './Bullet';
import {Points} from '../models/Score';

// TODO: this class is too big
class Terrain {
    private readonly terrain: Container;
    private vy: number = 0.04;
    private numRows: number = 0;
    private screenRows: number = 0;
    private tank: Tank;
    private readonly obstacleGrid: Container[][];

    constructor() {
        this.terrain = new Container();
        this.terrain.x = this.terrain.y = 0;
        app.stage.addChild(this.terrain);

        this.obstacleGrid = [];

        this.tick = this.tick.bind(this);
        this.shoot = this.shoot.bind(this);
        this.gameOver = this.gameOver.bind(this);
        this.gridUpdate = this.gridUpdate.bind(this);

        events.on(Events.TICK, this.tick);
        events.on(Events.SHOOT, this.shoot);
        events.on(Events.GAME_OVER, this.gameOver);
        events.on(Events.GRID_UPDATE, this.gridUpdate);
    }

    start() {
        this.gridInitialized = this.gridInitialized.bind(this);
        events.on(Events.GRID_INITIALIZED, this.gridInitialized);
    }

    gameOver() {
        const text = new Text('Game Over', {fill: 0xFF8811, fontFamily: 'Helvetica', fontSize: '40px'});
        text.anchor.set(0.5, 0.5);
        text.x = window.innerWidth / 2;
        text.y = window.innerHeight / 2;
        app.stage.addChild(text);
    }

    gridInitialized() {
        grid.getTileMatrix().forEach((row, rowNumber) => {
            this.numRows += 1;
            this.screenRows += 1;
            row.forEach((tile, column) => this.addTileToTerrain(tile, column, rowNumber));
            const obstacles: TilesObstacles[] = grid.getObstaclesRowArray(rowNumber);
            obstacles.forEach((tile, column) => this.addObstacleToTerrain(tile, column, rowNumber));
        });
        // TODO: move tank addition to a more appropriate place
        this.tank = new Tank(64, 600);
        this.tank.addToParent(this.terrain);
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

    gridUpdate(tile: Tile) {
        if (this.obstacleGrid[tile.row] && this.obstacleGrid[tile.row][tile.column]) {
            this.obstacleGrid[tile.row][tile.column].destroy();
        }
    }

    addObstacleToTerrain(tile: TilesObstacles, column: number, rowNumber: number) {
        let pattern: TilesObstacles = null;
        switch (tile) {
            case TilesObstacles.ROCK:
                pattern = ROCK;
        }
        if (pattern !== null) {
            const obstacle = createSpriteFromImage(pattern, column * Grid.TILE_SIZE, rowNumber * Grid.TILE_SIZE);
            this.terrain.addChild(obstacle);
            if (!this.obstacleGrid[rowNumber]) {
                this.obstacleGrid[rowNumber] = [];
            }
            this.obstacleGrid[rowNumber][column] = obstacle;
        }
    }

    tick(delta: number) {
        this.terrain.y += (delta * this.vy);
        cameraView.updateTopBoundary(-this.terrain.y);
        if (this.terrain.y > (this.numRows - this.screenRows) * Grid.TILE_SIZE) {
            this.numRows += 1;
            events.emit(Events.SCORE_INCREMENT, Points.NEW_ROW_ADDED);
            const rowNumber = this.screenRows - this.numRows;
            const row = grid.getPathsRow(rowNumber);
            row.forEach((tile, column) => this.addTileToTerrain(tile, column, rowNumber));
            const obstacles: TilesObstacles[] = grid.getObstaclesRowArray(rowNumber);
            obstacles.forEach((tile, column) => this.addObstacleToTerrain(tile, column, rowNumber));
            // Make sure tank show up on top
            this.tank.removeFromParent(this.terrain);
            this.tank.addToParent(this.terrain);
        }
        if (!cameraView.doesContain(this.tank.container)) {
            events.emit(Events.GAME_OVER);
        }
    }

    shoot(initial: EventsShoot) {
        const bullet = new Bullet(initial);
        bullet.addToParent(this.terrain);
    }
}

const terrain = new Terrain();

export { terrain };
