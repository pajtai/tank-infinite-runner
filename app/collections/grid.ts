import {Events, events} from '../Events';

import { randomIntFromInterval } from '../utils';
import {Points} from '../models/Points';
import {Levels} from '../models/Levels';
import {Rock} from '../views/Rock';
import {View} from '../views/View';
import {Tower} from '../views/Tower';
import {Rocket} from '../views/Rocket';
import {TowerRocket} from '../views/TowerRocket';

enum TilesPaths {
    GRASS,
    PATH_UP_LH,
    PATH_UP_RH,
    PATH_SIDE_LOWER,
    PATH_SIDE_UPPER,
    PATH_LEFT_TURN_LOWER_BIG,
    PATH_LEFT_TURN_UPPER_BIG,
    PATH_LEFT_TURN_LOWER_SMALL,
    PATH_LEFT_TURN_UPPER_SMALL,
    PATH_RIGHT_TURN_LOWER_BIG,
    PATH_RIGHT_TURN_UPPER_BIG,
    PATH_RIGHT_TURN_LOWER_SMALL,
    PATH_RIGHT_TURN_UPPER_SMALL
}
enum TilesObstacles {
    CLEAR,
    ROCK,
    TOWER
}

class Tile {
    public readonly column: number;
    public readonly row: number;

    constructor(column: number, row: number) {
        this.column = column;
        this.row = row;
    }
}

// TODO: randomly create lengths of wall
// TODO: always check that there is a pass through
class Grid {
    static TILE_SIZE: number = 64;
    private readonly columns: number;
    private readonly rows: number;
    private readonly grid1Ground: TilesPaths[][] = [];
    private readonly grid2Obstacles: View[][] = [];
    private currentLeftPathEdge: number;
    private previousLeftPathEdge: number;
    private lastRowTurned: number;
    private _level: number = 1;
    private static _grid: Grid;

    static getInstance() {
        if (!Grid._grid) {
            const columns = Math.ceil(window.innerWidth / Grid.TILE_SIZE);
            const rows = Math.ceil(window.innerHeight / Grid.TILE_SIZE);
            Grid._grid = new Grid(columns, rows);
        }
        return Grid._grid;
    }

    constructor(columns: number, rows: number) {
        this.columns = columns;
        this.rows = rows;
        this.level = this.level.bind(this);
        events.on(Events.SCORE_TOTAL_LEVEL, this.level);
    }

    level(level: number) {
        this._level = level;
    }

    getRandomLeftPathEdge() {
        return randomIntFromInterval(0, this.columns - 3);
    }

    clearObstructionsBelow(row: number) {
        let rowArray = this.grid2Obstacles[row];
        while (rowArray) {
            rowArray.forEach((obstacle, index) => {
                if (obstacle) {
                    obstacle.destroy();
                    rowArray[index] = null;
                }
            });
            ++row;
            rowArray = this.grid2Obstacles[row];
        }
    }

    generateInitialLandscape() {
        this.lastRowTurned = this.rows + 1;
        this.currentLeftPathEdge = this.getRandomLeftPathEdge();
        this.previousLeftPathEdge = this.currentLeftPathEdge;

        // Fill from the bottom up
        for (let row = this.rows - 1; row >= 0; row--) {
            const currentPathRowArray: TilesPaths[] = this.getPathRowArray(row);
            this.grid1Ground.unshift(currentPathRowArray);
        }
        events.emit(Events.GRID_INITIALIZED);
    }

    getPathsRow(row: number) {
        if (this.grid1Ground[row]) {
            return this.grid1Ground[row];
        }
        const currentRowArray: TilesPaths[] = this.getPathRowArray(row);
        this.grid1Ground.unshift(currentRowArray);
        return currentRowArray;
    }

    getObstaclesRowArray(row: number) {
        if (this.grid2Obstacles[row]) {
            return this.grid2Obstacles[row];
        }
        let currentRowArray: View[] = [];
        const paths: TilesPaths[] = this.getPathsRow(row);
        for (let column = 0; column < this.columns; ++column) {
            let rockChance = 0;
            let towerChance = 0;
            let rocketChance = 0;
            if (row < 5) {
                const level = Levels.getLevel(this._level);
                rockChance = level.probabilityRock;
                towerChance = level.probabilityTower;
                rocketChance = level.probabilityRocket;
            }
            if (paths[column] === TilesPaths.GRASS) {
                if (Math.random() < rocketChance) {
                    currentRowArray.push(new TowerRocket(column, row));
                } else {
                    currentRowArray.push(Math.random() < rockChance ? new Rock(column, row) : null);
                }
            } else if (this.isBigCorner(paths[column])) {
                currentRowArray.push(Math.random() < towerChance ? new Tower(column, row): null);
            } else {
                currentRowArray.push(null);
            }
        }
        this.grid2Obstacles[row] = currentRowArray;
        return currentRowArray;
    }

    shoot(tile: Tile) {
        const obstacle = this.grid2Obstacles[tile.row][tile.column];
        if (obstacle instanceof Rock) {
            this.grid2Obstacles[tile.row][tile.column] = null;
            obstacle.destroy();
            events.emit(Events.SCORE_INCREMENT_POINTS, Points.DESTROY_ROCK);
        }
        if (obstacle instanceof Tower) {
            const health = obstacle.hit();
            if (health <= 0) {
                this.grid2Obstacles[tile.row][tile.column] = null;
                obstacle.destroy();
                events.emit(Events.SCORE_INCREMENT_POINTS, Points.DESTROY_TOWER);
            }
        }
    }

    isBigCorner(tile: TilesPaths) {
        return tile === TilesPaths.PATH_LEFT_TURN_LOWER_BIG ||
                tile === TilesPaths.PATH_LEFT_TURN_UPPER_BIG ||
                tile === TilesPaths.PATH_RIGHT_TURN_LOWER_BIG ||
                tile === TilesPaths.PATH_RIGHT_TURN_UPPER_BIG;
    }

    getTileMatrix() {
        return this.grid1Ground;
    }

    isClear(tile: Tile) {
        return this.getObstaclesRowArray(tile.row)[tile.column] === null;
    }

    getObstacle(tile: Tile) {
        return this.getObstaclesRowArray(tile.row)[tile.column];
    }

    private getPathRowArray(row: number) {
        if (row + 3 <= this.lastRowTurned) {
            this.previousLeftPathEdge = this.currentLeftPathEdge;
            this.currentLeftPathEdge = this.getRandomLeftPathEdge();
            this.lastRowTurned = row;
        }

        let currentRowArray: TilesPaths[] = [];

        // First fill up all the grass
        for (let column = 0; column < this.columns; ++column) {
            currentRowArray.push(TilesPaths.GRASS);
        }

        if (this.previousLeftPathEdge < this.currentLeftPathEdge) {
            if (row === this.lastRowTurned) {
                // Right turn lower
                currentRowArray[this.previousLeftPathEdge] = TilesPaths.PATH_UP_LH;
                currentRowArray[this.previousLeftPathEdge + 1] = TilesPaths.PATH_RIGHT_TURN_LOWER_SMALL;
                for (let fillIn = this.previousLeftPathEdge + 2; fillIn < this.currentLeftPathEdge + 1; ++fillIn) {
                    currentRowArray[fillIn] = TilesPaths.PATH_SIDE_LOWER;
                }
                currentRowArray[this.currentLeftPathEdge + 1] = TilesPaths.PATH_RIGHT_TURN_LOWER_BIG
            } else if (row + 1 === this.lastRowTurned) {
                // Right turn upper
                currentRowArray[this.previousLeftPathEdge] = TilesPaths.PATH_RIGHT_TURN_UPPER_BIG;
                for (let fillIn = this.previousLeftPathEdge + 1; fillIn < this.currentLeftPathEdge; ++fillIn) {
                    currentRowArray[fillIn] = TilesPaths.PATH_SIDE_UPPER;
                }
                currentRowArray[this.currentLeftPathEdge] = TilesPaths.PATH_RIGHT_TURN_UPPER_SMALL;
                currentRowArray[this.currentLeftPathEdge + 1] = TilesPaths.PATH_UP_RH;
            } else {
                currentRowArray[this.currentLeftPathEdge] = TilesPaths.PATH_UP_LH;
                currentRowArray[this.currentLeftPathEdge + 1] = TilesPaths.PATH_UP_RH;
            }
        } else if (this.previousLeftPathEdge === this.currentLeftPathEdge) {
            currentRowArray[this.currentLeftPathEdge] = TilesPaths.PATH_UP_LH;
            currentRowArray[this.currentLeftPathEdge + 1] = TilesPaths.PATH_UP_RH;
        } else if (this.previousLeftPathEdge > this.currentLeftPathEdge) {
            // Left turn lower
            if (row === this.lastRowTurned) {
                currentRowArray[this.currentLeftPathEdge] = TilesPaths.PATH_LEFT_TURN_LOWER_BIG;
                for (let fillIn = this.currentLeftPathEdge + 1; fillIn < this.previousLeftPathEdge; ++fillIn) {
                    currentRowArray[fillIn] = TilesPaths.PATH_SIDE_LOWER;
                }
                currentRowArray[this.previousLeftPathEdge] = TilesPaths.PATH_LEFT_TURN_LOWER_SMALL;
                currentRowArray[this.previousLeftPathEdge + 1] = TilesPaths.PATH_UP_RH;
            } else if (row + 1 === this.lastRowTurned) {
                currentRowArray[this.currentLeftPathEdge] = TilesPaths.PATH_UP_LH;
                currentRowArray[this.currentLeftPathEdge + 1] = TilesPaths.PATH_LEFT_TURN_UPPER_SMALL;
                for (let fillIn = this.currentLeftPathEdge + 2; fillIn < this.previousLeftPathEdge + 1; ++fillIn) {
                    currentRowArray[fillIn] = TilesPaths.PATH_SIDE_UPPER;
                }
                currentRowArray[this.previousLeftPathEdge + 1] = TilesPaths.PATH_LEFT_TURN_UPPER_BIG;
            } else {
                currentRowArray[this.currentLeftPathEdge] = TilesPaths.PATH_UP_LH;
                currentRowArray[this.currentLeftPathEdge + 1] = TilesPaths.PATH_UP_RH;
            }
        }
        return currentRowArray;
    }


}

export { Grid, Tile, TilesPaths, TilesObstacles };
