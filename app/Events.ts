// @ts-ignore
import EventsEmitter from 'eev';
import {Tower} from './views/Tower';

const events = new EventsEmitter();

enum Events {
    BULLETS_CLEAR = 'bullets-clear',
    GAME_CONTINUE = 'game-continue',
    GAME_OVER = 'game-over',
    GAME_RESTART = 'game-restart',
    GRID_INITIALIZED = 'grid-initialized',
    TANK_MOVE = 'tank-move',
    TANK_SHOOT = 'tank-shoot',
    SCORE_HIGH_SCORE = 'score-high-score',
    SCORE_INCREMENT_MILES = 'score-increment-miles',
    SCORE_INCREMENT_POINTS = 'score-increment-points',
    SCORE_TOTAL_LEVEL = 'score-total-level',
    SCORE_TOTAL_MILES = 'score-total-miles',
    SCORE_TOTAL_POINTS = 'score-total-points',
    SHOT_FROM_TANK = 'shot-from-tank',
    SHOT_FROM_TOWER = 'shot-from-tower',
    TICK = 'tick'
}

class EventsShoot {
    public readonly x: number;
    public readonly y: number;
    public readonly trajectory: number;
    public readonly source: Tower;

    constructor(x: number, y: number, trajectory: number, source: Tower = null) {
        this.x = x;
        this.y = y;
        this.trajectory = trajectory;
        this.source = source;
    }
}

export { events, Events, EventsShoot };
