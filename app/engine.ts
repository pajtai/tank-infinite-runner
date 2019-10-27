import { app } from './app';
import { events, Events } from './events';
import { Time } from './models/time';

class Engine {
    private time: Time;

    constructor() {
        this.time = new Time();
    }

    start() {
        document.body.appendChild(app.view);

        app.ticker.add(() => {
            this.time.markTime();
            events.emit(Events.TICK, this.time.deltaSinceLastMark());
        });
    }
}

const engine = new Engine();

export { engine };
