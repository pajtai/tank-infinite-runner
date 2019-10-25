import EventsEmitter from 'eev';

const events = new EventsEmitter();

enum Events {
    GRID_UPDATE = 'grid-update'
}

export { events, Events };
