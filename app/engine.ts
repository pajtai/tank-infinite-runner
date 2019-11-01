import { app } from './app';
import { events, Events } from './events';
import { Time } from './models/time';
import {Score} from './models/score';
import {ScoreKeeper} from './views/score-keeper';

enum State {
    PLAYING,
    STOPPED
}

class Engine {
    private time: Time;
    private state: State;

    constructor() {
        this.state = State.STOPPED;
        this.time = new Time();
        this.gameOver = this.gameOver.bind(this);
        events.on(Events.GAME_OVER, this.gameOver);
    }

    start() {
        this.state = State.PLAYING;
        new Score();
        new ScoreKeeper();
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
        console.log('game over');
        this.state = State.STOPPED;
    }
}

const engine = new Engine();

export { engine };
