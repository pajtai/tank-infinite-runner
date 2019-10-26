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
    private grid: Tile[][];

    constructor(columns: number, rows: number) {
        this.columns = columns;
        this.rows = rows;
        this.grid = [];
    }

    getRandomLeftPathEdge() {
        return randomIntFromInterval(0, this.columns - 3);
    }

    generateInitialLandscape() {
        let lastRowTurned: number = this.rows + 1;
        let currentLeftPathEdge: number = this.getRandomLeftPathEdge();
        let previousLeftPathEdge: number = currentLeftPathEdge;

        // Fill from the bottom up
        for (let row = this.rows - 1; row >= 0; row--) {
            // Turns
            if (row + 3 <= lastRowTurned) {
                previousLeftPathEdge = currentLeftPathEdge;
                currentLeftPathEdge = this.getRandomLeftPathEdge();
                lastRowTurned = row;
            }

            let currentRowArray: Tile[] = [];

            // First fill up all the grass
            for (let column = 0; column < this.columns; ++column) {
                currentRowArray.push(Tile.GRASS);
            }


                console.log('turning row');
                if (previousLeftPathEdge < currentLeftPathEdge) {
                    if (row === lastRowTurned) {
                        // Right turn lower
                        currentRowArray[previousLeftPathEdge] = Tile.PATH_UP_LH;
                        currentRowArray[previousLeftPathEdge + 1] = Tile.PATH_RIGHT_TURN_LOWER_SMALL;
                        for (let fillIn = previousLeftPathEdge + 2; fillIn < currentLeftPathEdge + 1; ++fillIn) {
                            currentRowArray[fillIn] = Tile.PATH_SIDE_LOWER;
                        }
                        currentRowArray[currentLeftPathEdge + 1] = Tile.PATH_RIGHT_TURN_LOWER_BIG
                    } else if (row + 1 === lastRowTurned) {
                        // Right turn upper
                        currentRowArray[previousLeftPathEdge] = Tile.PATH_RIGHT_TURN_UPPER_BIG;
                        for (let fillIn = previousLeftPathEdge + 1; fillIn < currentLeftPathEdge; ++fillIn) {
                            currentRowArray[fillIn] = Tile.PATH_SIDE_UPPER;
                        }
                        currentRowArray[currentLeftPathEdge] = Tile.PATH_RIGHT_TURN_UPPER_SMALL;
                        currentRowArray[currentLeftPathEdge + 1] = Tile.PATH_UP_RH;
                    } else {
                        currentRowArray[currentLeftPathEdge] = Tile.PATH_UP_LH;
                        currentRowArray[currentLeftPathEdge + 1] = Tile.PATH_UP_RH;
                    }
                } else if (previousLeftPathEdge === currentLeftPathEdge) {
                    currentRowArray[currentLeftPathEdge] = Tile.PATH_UP_LH;
                    currentRowArray[currentLeftPathEdge + 1] = Tile.PATH_UP_RH;
                } else if (previousLeftPathEdge > currentLeftPathEdge) {
                    // Left turn lower
                    if (row === lastRowTurned) {
                        currentRowArray[currentLeftPathEdge] = Tile.PATH_LEFT_TURN_LOWER_BIG;
                        for (let fillIn = currentLeftPathEdge + 1; fillIn < previousLeftPathEdge; ++fillIn) {
                            currentRowArray[fillIn] = Tile.PATH_SIDE_LOWER;
                        }
                        currentRowArray[previousLeftPathEdge] = Tile.PATH_LEFT_TURN_LOWER_SMALL;
                        currentRowArray[previousLeftPathEdge + 1] = Tile.PATH_UP_RH;
                    } else if (row + 1 === lastRowTurned) {
                        currentRowArray[currentLeftPathEdge] = Tile.PATH_UP_LH;
                        currentRowArray[currentLeftPathEdge + 1] = Tile.PATH_LEFT_TURN_UPPER_SMALL;
                        for (let fillIn = currentLeftPathEdge + 2; fillIn < previousLeftPathEdge + 1; ++fillIn) {
                            currentRowArray[fillIn] = Tile.PATH_SIDE_UPPER;
                        }
                        currentRowArray[previousLeftPathEdge + 1] = Tile.PATH_LEFT_TURN_UPPER_BIG;
                    } else {
                        currentRowArray[currentLeftPathEdge] = Tile.PATH_UP_LH;
                        currentRowArray[currentLeftPathEdge + 1] = Tile.PATH_UP_RH;
                    }
                }

            this.grid.unshift(currentRowArray);
        }
        events.emit(Events.GRID_UPDATE);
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
