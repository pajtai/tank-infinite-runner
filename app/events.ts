// @ts-ignore
import * as EventsEmitter from 'eev';

const events = new EventsEmitter();

enum Events {
    GRID_UPDATE = 'grid-update',
    TICK = 'tick'
}

export { events, Events };
