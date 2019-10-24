import { TeamStatusDisplay } from '../pieces-misc/TeamStatusDisplay';
import { events, EVENT } from '../events';
import { Tower } from '../pieces-players/Tower';
import { engine } from '../engine';
import { Vehicle } from '../pieces-players/Vehicle';
import { grid, Grid } from '../models/grid';

class TeamStatus {
  constructor(team, x, y, funds) {
    this._team = team;
    this._funds = funds;
    this._teanStatusDisplay = new TeamStatusDisplay(x, y, funds);
    // TODO: move this to Player
    this.towerRequest = this.towerRequest.bind(this);
    this.destroyed = this.destroyed.bind(this);
    events.on(EVENT.TOWER_REQUEST, this.towerRequest);
    events.on(EVENT.DESTROYED, this.destroyed);
  }

  get funds() {
    return this._funds;
  }

  set funds(funds) {
    this._funds = funds;
    this._teanStatusDisplay.funds = funds;
  }

  // TODO: addToParent as mixin
  addToParent(parent) {
    this._teanStatusDisplay.addToParent(parent);
  }

  towerRequest(request) {
    if (request.team !== this._team) {
      return;
    }

    const requestedCell = grid.getColumnAndRow(request.position);
    if (
      grid.cellIsEmpty(requestedCell) &&
      grid.additionKeepsKeystoneToKeystonePathClear(requestedCell) &&
      this.funds >= Tower.price
    ) {
      this.funds -= Tower.price;
      const cell = grid.getColumnAndRow(request.position);
      const tower = new Tower(request.team, cell.column, cell.row);
      engine.add(tower);
      grid.setStateAt(
        cell.column,
        cell.row,
        request.team === 0 ? Grid.TOWER_FRIENDLY : Grid.TOWER_ENEMY
      );
      events.emit(EVENT.TOWER_ADDED, {
        request,
        ...cell
      });
      events.emit(EVENT.HIGHLIGHT_OFF);
    }
  }

  destroyed(destroyed) {
    if (destroyed.team === this._team) {
      return;
    }
    switch (destroyed.class) {
      case 'Vehicle':
        this.funds += Vehicle.price / 2;
        break;
      case 'Tower':
        this.funds += Tower.price / 2;
        break;
      default:
        break;
    }
  }
}

export { TeamStatus };
