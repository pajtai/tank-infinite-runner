import { EVENT, events } from '../events';
import { app } from '../app';
import { TowerKeystone } from '../pieces-players/TowerKeystone';
import { randomIntFromInterval } from '../utils';
import { engine } from '../engine';
import { TeamStatus } from './TeamStatus';
import { grid, Grid } from '../models/grid';

class PlayerSelf {
  constructor() {
    this.team = 0;
    this.width = window.innerWidth;
    this.height = window.innerHeight;
    const column = 0;
    const row = randomIntFromInterval(2, grid._rows - 2);
    const tower = new TowerKeystone(0, column, row);
    engine.add(tower);
    grid.setStateAt(column, row, Grid.TOWER_KEYSTONE_FRIENDLY);

    const displayFriendly = new TeamStatus(this.team, 0, 0, 500);
    displayFriendly.addToParent(app.stage);

    this._highlight = false;
  }

  addTowerIfNeeded(global) {
    events.emit(EVENT.TOWER_REQUEST, {
      team: 0,
      position: global
    });
  }
}

export { PlayerSelf };
