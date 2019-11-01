// @ts-ignore
import * as EventsEmitter from 'eev';

const events = new EventsEmitter();

enum Events {
    GAME_OVER = 'game-over',
    GRID_INITIALIZED = 'grid-initialized',
    GRID_UPDATE = 'grid-update',
    MOVEMENT = 'movement',
    SCORE_INCREMENT = 'score-increment',
    SCORE_TOTAL = 'score-tota',
    SHOOT = 'shoot',
    TICK = 'tick'
}

class EventsShoot {
    public readonly x: number;
    public readonly y: number;
    public readonly trajectory: number;

    constructor(x: number, y: number, trajectory: number) {
        this.x = x;
        this.y = y;
        this.trajectory = trajectory;
    }
}

export { events, Events, EventsShoot };
