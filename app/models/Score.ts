import {events, Events} from '../events';

enum Points {
    DESTROY_ROCK = 50,
    NEW_ROW_ADDED = 100,
    SHOT_FIRED = -10
}

class Score {

    private score: number = 0;

    constructor() {
        this.scoreIncrement = this.scoreIncrement.bind(this);

        events.on(Events.SCORE_INCREMENT, this.scoreIncrement);
    }

    scoreIncrement(delta: number) {
        this.score += delta;
        events.emit(Events.SCORE_TOTAL, this.score);
    }
}

export {Score, Points};
