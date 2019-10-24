import { pieces } from '../models/pieces';
import { Vehicle } from '../pieces-players/Vehicle';
import { EVENT, events } from '../events';
import { engine } from '../engine';
import { TowerKeystone } from '../pieces-players/TowerKeystone';
import { getClosestCell, randomIntFromInterval } from '../utils';
import { TeamStatus } from './TeamStatus';
import { app } from '../app';
import { grid, Grid } from '../models/grid';
import { Time } from '../models/time';
import { Team } from './Team';

class PlayerEnemy {
  constructor() {
    this.team = 1;
    this.towerBuilt = new Time();
    this.towerBuildDuration = 5000;
    this.destroyed = this.destroyed.bind(this);
    events.on(EVENT.DESTROYED, this.destroyed);
    this.width = window.innerWidth;
    this.height = window.innerHeight;

    const column = grid._columns - 2;
    const row = randomIntFromInterval(2, grid._rows - 2);
    const tower = new TowerKeystone(1, column, row);
    this._tower = tower;
    engine.add(tower);
    grid.setStateAt(column, row, Grid.TOWER_KEYSTONE_ENEMY);

    const displayEnemy = new TeamStatus(this.team, this.width - 256, 0, 500);
    displayEnemy.x = this.width - displayEnemy.width;
    displayEnemy.addToParent(app.stage);

    this.spawnTank();

    this.tick = this.tick.bind(this);
    events.on(EVENT.TICK, this.tick);
  }

  destroyed(destroyed) {
    pieces.remove(destroyed.instance);
    switch (destroyed.class) {
      case 'Vehicle':
        this.spawnTank();
        break;
      default:
        break;
    }
  }

  spawnTank() {
    engine.add(
      new Vehicle(
        1,
        this._tower._boundingContainer.x,
        this._tower._boundingContainer.y,
        50
      )
    );
  }

  tick() {
    this.towerBuilt.markTime();
    if (this.towerBuilt.timeSinceLastClear() > this.towerBuildDuration) {
      this.towerBuilt.clear();
      console.log('building tower');
      this.buildTowerClosestToFriendlyeKeystoneTower();
    }
  }

  buildTowerClosestToFriendlyeKeystoneTower() {
    const enemyTowers = grid.getAllTowersOfTeam(Team.ENEMY);
    const friendly = grid.getKeystoneTowerLocation(Team.FRIENDLY);

    const closestEnemyTower = getClosestCell(friendly, enemyTowers);
    console.log('closest', closestEnemyTower);
    const possibilities = grid.getHighlightsArray(closestEnemyTower);
    const cell = getClosestCell(friendly, possibilities);
    events.emit(EVENT.TOWER_REQUEST, {
      team: 1,
      position: grid.getXandY(cell)
    });
  }

  getClosestTowerToFriendlyKeystoneTower() {
    grid.getAllTowersOfTeam(Team.FRIENDLY);
  }
}

export { PlayerEnemy };
