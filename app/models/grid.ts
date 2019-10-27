import {Events, events} from '../events';

import { randomIntFromInterval } from '../utils';

enum Tile {
    WALL,
    NO_WALL,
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

// TODO: randomly create lengths of wall
// TODO: always check that there is a pass through
class Grid {
    static TILE_SIZE: number = 64;
    private readonly columns: number;
    private readonly rows: number;
    private readonly grid: Tile[][];
    private currentLeftPathEdge: number;
    private previousLeftPathEdge: number;
    private lastRowTurned: number;

    constructor(columns: number, rows: number) {
        this.columns = columns;
        this.rows = rows;
        this.grid = [];
    }

    getRandomLeftPathEdge() {
        return randomIntFromInterval(0, this.columns - 3);
    }

    generateInitialLandscape() {
        this.lastRowTurned = this.rows + 1;
        this.currentLeftPathEdge = this.getRandomLeftPathEdge();
        this.previousLeftPathEdge = this.currentLeftPathEdge;

        // Fill from the bottom up
        for (let row = this.rows - 1; row >= 0; row--) {
            const currentRowArray: Tile[] = this.getRowArray(row);
            this.grid.unshift(currentRowArray);
        }
        events.emit(Events.GRID_UPDATE);
    }

    getNewRow(row: number) {
        const currentRowArray: Tile[] = this.getRowArray(row);
        this.grid.unshift(currentRowArray);
        return currentRowArray;
    }

    getRowArray(row: number) {
        if (row + 3 <= this.lastRowTurned) {
            this.previousLeftPathEdge = this.currentLeftPathEdge;
            this.currentLeftPathEdge = this.getRandomLeftPathEdge();
            this.lastRowTurned = row;
        }

        let currentRowArray: Tile[] = [];

        // First fill up all the grass
        for (let column = 0; column < this.columns; ++column) {
            currentRowArray.push(Tile.GRASS);
        }

        if (this.previousLeftPathEdge < this.currentLeftPathEdge) {
            if (row === this.lastRowTurned) {
                // Right turn lower
                currentRowArray[this.previousLeftPathEdge] = Tile.PATH_UP_LH;
                currentRowArray[this.previousLeftPathEdge + 1] = Tile.PATH_RIGHT_TURN_LOWER_SMALL;
                for (let fillIn = this.previousLeftPathEdge + 2; fillIn < this.currentLeftPathEdge + 1; ++fillIn) {
                    currentRowArray[fillIn] = Tile.PATH_SIDE_LOWER;
                }
                currentRowArray[this.currentLeftPathEdge + 1] = Tile.PATH_RIGHT_TURN_LOWER_BIG
            } else if (row + 1 === this.lastRowTurned) {
                // Right turn upper
                currentRowArray[this.previousLeftPathEdge] = Tile.PATH_RIGHT_TURN_UPPER_BIG;
                for (let fillIn = this.previousLeftPathEdge + 1; fillIn < this.currentLeftPathEdge; ++fillIn) {
                    currentRowArray[fillIn] = Tile.PATH_SIDE_UPPER;
                }
                currentRowArray[this.currentLeftPathEdge] = Tile.PATH_RIGHT_TURN_UPPER_SMALL;
                currentRowArray[this.currentLeftPathEdge + 1] = Tile.PATH_UP_RH;
            } else {
                currentRowArray[this.currentLeftPathEdge] = Tile.PATH_UP_LH;
                currentRowArray[this.currentLeftPathEdge + 1] = Tile.PATH_UP_RH;
            }
        } else if (this.previousLeftPathEdge === this.currentLeftPathEdge) {
            currentRowArray[this.currentLeftPathEdge] = Tile.PATH_UP_LH;
            currentRowArray[this.currentLeftPathEdge + 1] = Tile.PATH_UP_RH;
        } else if (this.previousLeftPathEdge > this.currentLeftPathEdge) {
            // Left turn lower
            if (row === this.lastRowTurned) {
                currentRowArray[this.currentLeftPathEdge] = Tile.PATH_LEFT_TURN_LOWER_BIG;
                for (let fillIn = this.currentLeftPathEdge + 1; fillIn < this.previousLeftPathEdge; ++fillIn) {
                    currentRowArray[fillIn] = Tile.PATH_SIDE_LOWER;
                }
                currentRowArray[this.previousLeftPathEdge] = Tile.PATH_LEFT_TURN_LOWER_SMALL;
                currentRowArray[this.previousLeftPathEdge + 1] = Tile.PATH_UP_RH;
            } else if (row + 1 === this.lastRowTurned) {
                currentRowArray[this.currentLeftPathEdge] = Tile.PATH_UP_LH;
                currentRowArray[this.currentLeftPathEdge + 1] = Tile.PATH_LEFT_TURN_UPPER_SMALL;
                for (let fillIn = this.currentLeftPathEdge + 2; fillIn < this.previousLeftPathEdge + 1; ++fillIn) {
                    currentRowArray[fillIn] = Tile.PATH_SIDE_UPPER;
                }
                currentRowArray[this.previousLeftPathEdge + 1] = Tile.PATH_LEFT_TURN_UPPER_BIG;
            } else {
                currentRowArray[this.currentLeftPathEdge] = Tile.PATH_UP_LH;
                currentRowArray[this.currentLeftPathEdge + 1] = Tile.PATH_UP_RH;
            }
        }
        return currentRowArray;
    }

    getRandomTile() {
        return Math.random() < 0.2 ? Tile.WALL : Tile.NO_WALL;
    }

    getTileMatrix() {
        return this.grid;
    }
}

const columns = Math.ceil(window.innerWidth / Grid.TILE_SIZE);
const rows = Math.ceil(window.innerHeight / Grid.TILE_SIZE);
const grid = new Grid(columns, rows);

export { grid, Grid, Tile };
