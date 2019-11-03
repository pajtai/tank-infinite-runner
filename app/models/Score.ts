import {Events, events} from '../events';
import {Levels} from './Levels';

class Score {
    private _totalScore: number = 0;
    private _totalMiles: number = 0;
    private _level: number = 0;
    private _levels: Levels = new Levels();

    constructor() {

        this.scoreIncrement = this.scoreIncrement.bind(this);
        this.milesIncrement = this.milesIncrement.bind(this);

        events.on(Events.SCORE_INCREMENT_POINTS, this.scoreIncrement);
        events.on(Events.SCORE_INCREMENT_MILES, this.milesIncrement);

        events.emit(Events.SCORE_TOTAL_POINTS, this._totalScore);
        events.emit(Events.SCORE_TOTAL_MILES, this._totalMiles);
        events.emit(Events.SCORE_TOTAL_LEVEL, this._level);
    }

    scoreIncrement(total: number) {
        this._totalScore += total;
        events.emit(Events.SCORE_TOTAL_POINTS, this._totalScore);
    }

    milesIncrement(total: number) {
        const previousLevel = this._level;
        this._totalMiles += total;
        this._level = this._levels.getLevelFromMiles(this._totalMiles);
        if (previousLevel !== this._level) {
            events.emit(Events.SCORE_TOTAL_LEVEL, this._level);
        }
        events.emit(Events.SCORE_TOTAL_MILES, this._totalMiles);
    }
}

export  {Score};
