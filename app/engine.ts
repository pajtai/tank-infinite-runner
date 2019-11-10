import { app } from './app';
import { events, Events } from './events';
import { Time } from './models/time';
import {ScoreKeeper} from './views/ScoreKeeper';
import {GameOver} from './views/GameOver';

enum State {
    PLAYING,
    STOPPED
}

class Engine {
    private time: Time;
    private state: State;
    private static _engine: Engine = null;

    static getInstance() {
        if (!Engine._engine) {
            Engine._engine = new Engine();
        }
        return Engine._engine;
    }

    constructor() {
        this.state = State.STOPPED;
        this.time = new Time();
        this.gameOver = this.gameOver.bind(this);
        events.on(Events.GAME_OVER, this.gameOver);
    }

    start() {
        this.state = State.PLAYING;
        new ScoreKeeper();
        new GameOver();
        document.body.appendChild(app.view);

        app.ticker.add(() => {
            // TODO: how do you stop the ticker
            if (this.state !== State.PLAYING) {
                return;
            }
            this.time.markTime();
            events.emit(Events.TICK, this.time.deltaSinceLastMark());
        });
    }

    gameOver() {
        this.state = State.STOPPED;
    }
}

export { Engine };
