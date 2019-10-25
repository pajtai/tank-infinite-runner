import {Events, events} from '../events';

enum Tile {
    WALL,
    NO_WALL
}

// TODO: randomly creat lengths of wall
// TODO: always check that there is a pass through
class Grid {
    static TILE_SIZE: number = 64;
    private readonly columns: number;
    private readonly rows: number;
    private grid: Tile[];

    constructor(columns: number, rows: number) {
        this.columns = columns;
        this.rows = rows;
        this.grid = [];
    }

    generateInitialLandscape() {
        for (let i = 0; i < this.columns * this.rows; ++i) {
            this.grid.push(this.getRandomTile());
        }
        events.emit(Events.GRID_UPDATE);
    }

    getRandomTile() {
        return Math.random() < 0.2 ? Tile.WALL : Tile.NO_WALL;
    }

    getTileMatrix() {
        const matrix:Tile[][] = [];
        let currentRow: Tile[] = null;
        this.grid.forEach((item, index) => {
            if (index % this.columns === 0) {
                currentRow = [];
                matrix.push(currentRow);
            }
            currentRow.push(item);
        });
        return matrix;
    }
}

const columns = Math.ceil(window.innerWidth / Grid.TILE_SIZE);
const rows = Math.ceil(window.innerHeight / Grid.TILE_SIZE);
const grid = new Grid(columns, rows);

export { grid, Grid };
