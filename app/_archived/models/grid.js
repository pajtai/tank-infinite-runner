import { Graphics } from 'pixi.js';
import { app } from '../app';
import PF from 'pathfinding';
import { EVENT, events } from '../events';
import { Team } from '../state/Team';

class Grid {
  constructor() {
    this._gridSize = 64;

    this._width = window.innerWidth;
    this._height = window.innerHeight;

    this._columns = Math.ceil(this._width / this._gridSize);
    this._rows = Math.ceil(this._height / this._gridSize);

    this._towerKeystoneEnemy = null;
    this._towerKeystoneFriendly = null;

    this._gridMatrix = [];
    this.drawAndPopulateGrid();

    this._finder = new PF.AStarFinder();

    this.destroyed = this.destroyed.bind(this);
    events.on(EVENT.DESTROYED, this.destroyed);
  }

  destroyed(destroyed) {
    switch (destroyed.class) {
      case 'Tower':
        this.setStateAt(destroyed.column, destroyed.row, Grid.EMPTY);
        break;
    }
  }

  setStateAt(column, row, state) {
    switch (state) {
      case Grid.TOWER_KEYSTONE_FRIENDLY:
        this._towerKeystoneFriendly = { column, row };
        break;
      case Grid.TOWER_KEYSTONE_ENEMY:
        this._towerKeystoneEnemy = { column, row };
    }
    this._gridMatrix[row][column] = state;
  }

  cellArrayToCellObject(arr) {
    return {
      column: arr[0],
      row: arr[1]
    };
  }

  log() {
    console.log('[');
    this._gridMatrix.forEach(row => console.log(row));
    console.log(']');
  }

  cellIsEmpty(cell) {
    return Grid.EMPTY === this._gridMatrix[cell.row][cell.column];
  }

  cellIsKeystoneTower(cell) {
    const state = this._gridMatrix[cell.row][cell.column];
    return (
      state === Grid.TOWER_KEYSTONE_FRIENDLY ||
      state === Grid.TOWER_KEYSTONE_ENEMY
    );
  }

  drawAndPopulateGrid() {
    let rows = this._rows;
    let columns = this._columns;
    const dots = new Graphics();
    dots.moveTo(0, 0).beginFill(0xff0000, 0.4);
    while (rows--) {
      this._gridMatrix.unshift([]);
      while (columns--) {
        // index 0 is the new empty array we just unshifted
        this._gridMatrix[0][columns] = Grid.EMPTY;
        dots.drawCircle(columns * this._gridSize, rows * this._gridSize, 2);
      }
      columns = this._columns;
    }
    app.stage.addChild(dots);
  }

  getX(column) {
    return column * this._gridSize + this._gridSize / 2;
  }

  getY(row) {
    return row * this._gridSize + this._gridSize / 2;
  }

  getXandY(cell) {
    return {
      x: this.getX(cell.column),
      y: this.getY(cell.row)
    };
  }

  getColumnAndRow(point) {
    return {
      column: Math.floor(point.x / this._gridSize),
      row: Math.floor(point.y / this._gridSize)
    };
  }

  cellsAreEqual(cell1, cell2) {
    return cell1.column === cell2.column && cell1.row === cell2.row;
  }

  filter(predicate) {
    const filtered = [];

    let rows = this._rows;
    let columns = this._columns;

    while (rows-- > 0) {
      while (columns-- > 0) {
        const state = this._gridMatrix[rows][columns];
        const cell = { column: columns, row: rows, state };
        if (this.isInGrid(cell) && predicate(state)) {
          console.log('got it');
          filtered.push(cell);
        }
      }
      columns = this._columns;
    }

    return filtered.length ? filtered : null;
  }

  isInGrid(cell) {
    return (
      cell.column >= 0 &&
      cell.row >= 0 &&
      cell.column < this._columns &&
      cell.row < this._rows
    );
  }

  getPathToEnemyKeystoneTower(team, column, row) {
    const location = this.getEnemyKeystoneTowerLocation(team);
    const grid = this.getPathFindingGrid();
    const path = this._finder.findPath(
      column,
      row,
      location.column,
      location.row,
      grid
    );
    return path;
  }

  getPathFindingGrid() {
    let rows = this._rows;
    let columns = this._columns;

    const grid = [];

    while (rows--) {
      grid.unshift([]);
      while (columns--) {
        let currentCell = { column: columns, row: rows };
        // index 0 is the new empty array we just unshifted
        grid[0][columns] =
          this.cellIsEmpty(currentCell) || this.cellIsKeystoneTower(currentCell)
            ? 0
            : 1;
      }
      columns = this._columns;
    }
    return new PF.Grid(grid);
  }

  getKeystoneTowerLocation(team) {
    return team === Team.FRIENDLY
      ? this._towerKeystoneFriendly
      : this._towerKeystoneEnemy;
  }

  // TODO: delete
  getEnemyKeystoneTowerLocation(team) {
    return team === Team.FRIENDLY
      ? this._towerKeystoneEnemy
      : this._towerKeystoneFriendly;
  }

  additionKeepsKeystoneToKeystonePathClear(requestedCell) {
    const testGrid = this.getPathFindingGrid();
    testGrid.setWalkableAt(requestedCell.column, requestedCell.row, false);
    return !!this._finder.findPath(
      this._towerKeystoneFriendly.column,
      this._towerKeystoneFriendly.row,
      this._towerKeystoneEnemy.column,
      this._towerKeystoneEnemy.row,
      testGrid
    ).length;
  }

  getAllTowersOfTeam(team) {
    const friendlyArray = [Grid.TOWER_KEYSTONE_FRIENDLY, Grid.TOWER_FRIENDLY];
    const enemyArray = [Grid.TOWER_KEYSTONE_ENEMY, Grid.TOWER_ENEMY];
    const filterArray = team === Team.FRIENDLY ? friendlyArray : enemyArray;

    return this.filter(status => {
      return filterArray.includes(status);
    });
  }

  getHighlightsArray(cell) {
    const map = [
      [0, 1, 1, 1, 0],
      [1, 1, 1, 1, 1],
      [1, 1, 0, 1, 1],
      [1, 1, 1, 1, 1],
      [0, 1, 1, 1, 0]
    ];

    const possibilities = [];

    map.forEach((highlightRow, rowIndex) => {
      highlightRow.forEach((highlightRow, columnIndex) => {
        const column = cell.column + columnIndex - 2;
        const row = cell.row + rowIndex - 2;
        if (highlightRow && this.cellIsEmpty({ column, row })) {
          possibilities.push({ column, row });
        }
      });
    });

    return possibilities;
  }
}

Grid.EMPTY = 0;
Grid.TOWER_KEYSTONE_FRIENDLY = 1;
Grid.TOWER_KEYSTONE_ENEMY = 2;
Grid.TOWER_FRIENDLY = 3;
Grid.TOWER_ENEMY = 4;

const grid = new Grid();

export { grid, Grid };
