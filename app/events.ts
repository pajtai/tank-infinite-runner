// @ts-ignore
import * as EventsEmitter from 'eev';

const events = new EventsEmitter();

enum Events {
    GAME_OVER = 'game-over',
    GRID_INITIALIZED = 'grid-update',
    TICK = 'tick'
}

export { events, Events };
