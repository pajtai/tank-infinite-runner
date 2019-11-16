import { app } from './app';
import { events, Events } from './Events';
import { Time } from './models/Time';
import {ScoreKeeper} from './views/ScoreKeeper';
import {GameOver} from './views/GameOver';
import {State, States} from './State';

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
        this.state = State.getInstance();
        this.time = new Time();
        this.gameOver = this.gameOver.bind(this);

        events.on(Events.GAME_OVER, this.gameOver);
    }

    start() {
        this.state.state = States.PLAYING;
        new ScoreKeeper();
        new GameOver();
        document.body.appendChild(app.view);

        app.ticker.add(() => {
            // TODO: how do you stop the ticker
            this.time.markTime();
            if (this.state.state !== States.PLAYING) {
                return;
            }
            events.emit(Events.TICK, this.time.deltaSinceLastMark());
        });
    }

    gameOver() {
        this.state.state = States.STOPPED;
    }
}

export { Engine };
