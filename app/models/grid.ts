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

    generateInitialLandscape() {
        let lastTurn: number = -2;
        let currentLeftPathEdge: number = randomIntFromInterval(0, this.columns - 3);
        let previousLeftPathEdge: number = currentLeftPathEdge;

        for (let row = 0; row < this.rows; row++) {
            let currentRowArray: Tile[] = [];
            this.grid.unshift(currentRowArray);
            if (row - 2 >= lastTurn) {
                previousLeftPathEdge = currentLeftPathEdge;
                currentLeftPathEdge = randomIntFromInterval(0, this.columns - 3);
                if (currentLeftPathEdge !== previousLeftPathEdge) {
                    lastTurn = row;
                }
            }

            // First add grass everywhere
            for (let column = 0; column < this.columns; ++column) {
                currentRowArray.unshift(Tile.GRASS);
            }

            // Then add the path
            if (lastTurn === row) {
                console.log(previousLeftPathEdge, currentLeftPathEdge);
                if (previousLeftPathEdge === currentLeftPathEdge) {
                    currentRowArray[currentLeftPathEdge] = Tile.PATH_UP_LH;
                    currentRowArray[currentLeftPathEdge + 1] = Tile.PATH_UP_RH;
                } else if (previousLeftPathEdge > currentLeftPathEdge) {
                    currentRowArray[currentLeftPathEdge] = Tile.PATH_LEFT_TURN_LOWER_BIG;
                    for (let i = 1; i < previousLeftPathEdge - currentLeftPathEdge - 1; ++i) {
                        currentRowArray[currentLeftPathEdge + i] = Tile.PATH_SIDE_LOWER;
                    }
                    currentRowArray[previousLeftPathEdge - 1] = Tile.PATH_LEFT_TURN_LOWER_SMALL;
                    currentRowArray[previousLeftPathEdge] = Tile.PATH_UP_RH;
                } else if (previousLeftPathEdge < currentLeftPathEdge) {
                    currentRowArray[currentLeftPathEdge] = Tile.PATH_RIGHT_TURN_LOWER_BIG;
                    for (let i = 1; i < currentLeftPathEdge - previousLeftPathEdge; ++i) {
                        currentRowArray[previousLeftPathEdge + i] = Tile.PATH_SIDE_LOWER;
                    }
                    currentRowArray[previousLeftPathEdge] = Tile.PATH_UP_LH;
                    currentRowArray[previousLeftPathEdge + 1] = Tile.PATH_RIGHT_TURN_LOWER_SMALL;
                }
            }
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
