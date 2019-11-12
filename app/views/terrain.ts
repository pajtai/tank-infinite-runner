import {events, Events, EventsShoot} from '../Events';
import {Grid, TilesPaths} from '../collections/grid';
import {app} from '../app';
import {Container, Text, Texture} from 'pixi.js';
import {createSpriteFromTexture} from '../utils';
import {Tank} from './Tank';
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
    private _tank: Tank;
    private static _terrain: Terrain = null;
    private _grid: Grid;
    private _levelText: Text;
    private _instructionText: Text;

    static getInstance() {
        if (!this._terrain) {
            this._terrain = new Terrain();
        }
        return this._terrain;
    }

    constructor() {
        this.terrain = new Container();
        this._grid = Grid.getInstance();
        this.terrain.x = this.terrain.y = 0;
        app.stage.addChild(this.terrain);
        this._tank = Tank.getInstance();
        this._tank.addToParent(this.terrain);

        this.tick = this.tick.bind(this);
        this.shotFromTank = this.shotFromTank.bind(this);
        this.shotFromTower = this.shotFromTower.bind(this);
        this.levelUp = this.levelUp.bind(this);
        this.gameOver = this.gameOver.bind(this);
        this.clearObstructions = this.clearObstructions.bind(this);

        events.on(Events.TICK, this.tick);
        events.on(Events.SHOT_FROM_TANK, this.shotFromTank);
        events.on(Events.SHOT_FROM_TOWER, this.shotFromTower);
        events.on(Events.SCORE_TOTAL_LEVEL, this.levelUp);
        events.on(Events.GAME_OVER, this.gameOver);
    }

    start() {
        this.gridInitialized = this.gridInitialized.bind(this);
        events.on(Events.GRID_INITIALIZED, this.gridInitialized);
    }

    clearObstructions() {
        const rowNumber: number = this.screenRows - this.numRows;
        this._grid.clearObstructionsBelow(rowNumber);
        this._tank.container.x = window.innerWidth/2;
        this._tank.container.y = rowNumber * Grid.TILE_SIZE + window.innerHeight/2;
    }

    gameOver() {
        if (this._instructionText) {
            this._instructionText.destroy();
            this._instructionText = null;
        }
        if (this._levelText) {
            this._levelText.destroy();
            this._levelText = null;
        }
    }

    levelUp(level: number) {
        if (level <= 1) {
            return;
        }
        const text = new Text(`Level ${level}`, {fill: 0xFF8811, fontFamily: 'Helvetica', fontSize: '30px'});
        text.anchor.set(0.5, 0);
        text.x = window.innerWidth / 2;
        text.y = (this.screenRows - this.numRows) * Grid.TILE_SIZE;
        this._levelText = text;
        this.terrain.addChild(text);
    }

    gridInitialized() {
        this._grid.getTileMatrix().forEach((row, rowNumber) => {
            this.numRows += 1;
            this.screenRows += 1;
            row.forEach((tile, column) => this.addTileToTerrain(tile, column, rowNumber));
            const obstacles: View[] = this._grid.getObstaclesRowArray(rowNumber);
            obstacles.forEach((tile) => this.addObstacleToTerrain(tile));
        });

        const text = new Text('Arrow keys move.\na, w, s, d shoots.', {fill: 0xFF8811, fontFamily: 'Helvetica', fontSize: '24px'});
        text.anchor.set(0.5, 0);
        text.x = window.innerWidth / 2;
        text.y = 0;
        this._instructionText = text;
        this.terrain.addChild(text);
    }

    addTileToTerrain(tile: TilesPaths, column: number, rowNumber: number) {
        let pattern: Texture;
        // TODO: no need for switch, just app.loader.resources[variable].texture
        switch (tile) {
            case TilesPaths.PATH_UP_LH:
                pattern = app.loader.resources.PATH_UP_LH.texture;
                break;
            case TilesPaths.PATH_UP_RH:
                pattern = app.loader.resources.PATH_UP_RH.texture;
                break;
            case TilesPaths.PATH_LEFT_TURN_LOWER_BIG:
                pattern = app.loader.resources.PATH_LEFT_TURN_LOWER_BIG.texture;
                break;
            case TilesPaths.PATH_LEFT_TURN_LOWER_SMALL:
                pattern = app.loader.resources.PATH_LEFT_TURN_LOWER_SMALL.texture;
                break;
            case TilesPaths.PATH_RIGHT_TURN_LOWER_BIG:
                pattern = app.loader.resources.PATH_RIGHT_TURN_LOWER_BIG.texture;
                break;
            case TilesPaths.PATH_RIGHT_TURN_LOWER_SMALL:
                pattern = app.loader.resources.PATH_RIGHT_TURN_LOWER_SMALL.texture;
                break;
            case TilesPaths.PATH_LEFT_TURN_UPPER_BIG:
                pattern = app.loader.resources.PATH_LEFT_TURN_UPPER_BIG.texture;
                break;
            case TilesPaths.PATH_LEFT_TURN_UPPER_SMALL:
                pattern = app.loader.resources.PATH_LEFT_TURN_UPPER_SMALL.texture;
                break;
            case TilesPaths.PATH_RIGHT_TURN_UPPER_BIG:
                pattern = app.loader.resources.PATH_RIGHT_TURN_UPPER_BIG.texture;
                break;
            case TilesPaths.PATH_RIGHT_TURN_UPPER_SMALL:
                pattern = app.loader.resources.PATH_RIGHT_TURN_UPPER_SMALL.texture;
                break;
            case TilesPaths.PATH_SIDE_LOWER:
                pattern = app.loader.resources.PATH_SIDE_LOWER.texture;
                break;
            case TilesPaths.PATH_SIDE_UPPER:
                pattern = app.loader.resources.PATH_SIDE_UPPER.texture;
                break;
            default:
                pattern = app.loader.resources.GRASS.texture;
                break;
        }
        // TODO: add column / row conversion to pixels as a utility
        this.terrain.addChild(createSpriteFromTexture(pattern, column * Grid.TILE_SIZE, rowNumber * Grid.TILE_SIZE));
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
            const row = this._grid.getPathsRow(rowNumber);
            row.forEach((tile, column) => this.addTileToTerrain(tile, column, rowNumber));
            const obstacles: View[] = this._grid.getObstaclesRowArray(rowNumber);
            obstacles.forEach((tile) => this.addObstacleToTerrain(tile));

            if (this._levelText && cameraView.doesContain(this._levelText)) {
                this.terrain.removeChild(this._levelText);
                this.terrain.addChild(this._levelText);
            }
            if (this._levelText && cameraView.offCamera(this._levelText).bottom) {
                this._levelText = null;
            }

            // Make sure this._tank show up on top
            this._tank.removeFromParent(this.terrain);
            this._tank.addToParent(this.terrain);

            // TODO: destroy all paths
            const lastRow = this._grid.getObstaclesRowArray(rowNumber + this.screenRows);
            lastRow.forEach(obstacle => {
                if (obstacle !== null && !(obstacle instanceof Rock)) {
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

export { Terrain };
