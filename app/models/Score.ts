import {Events, events} from '../Events';
import {Level, Levels} from './Levels';

class Score {
    private _totalScore: number = 0;
    private _totalMiles: number = 0;
    private _levelNumber: number = 0;
    private _highScore: number = 0;
    private _level: Level = Levels.getLevel(1);
    private static _score: Score = null;

    static getInstance() {
        if (!Score._score) {
            Score._score = new Score();
        }
        return Score._score;
    }

    start() {
        this._highScore = parseInt(localStorage.getItem('highScore')) || 0;
        this.scoreIncrement = this.scoreIncrement.bind(this);
        this.milesIncrement = this.milesIncrement.bind(this);

        events.on(Events.SCORE_INCREMENT_POINTS, this.scoreIncrement);
        events.on(Events.SCORE_INCREMENT_MILES, this.milesIncrement);

        events.emit(Events.SCORE_TOTAL_POINTS, this._totalScore);
        events.emit(Events.SCORE_TOTAL_MILES, this._totalMiles);
        events.emit(Events.SCORE_TOTAL_LEVEL, this._levelNumber);
        events.emit(Events.SCORE_HIGH_SCORE, this._highScore);
    }

    clearPoints() {
        this._totalScore = 0;
        events.emit(Events.SCORE_TOTAL_POINTS, this._totalScore);
    }

    clearLevels() {
        this._levelNumber = 0;
        this._totalMiles = 0;
        this.milesIncrement(0);
    }

    scoreIncrement(total: number) {
        this._totalScore += total;
        if (this._totalScore > this._highScore) {
            this._highScore = this._totalScore;
            localStorage.setItem('highScore', '' + this._highScore);
        }
        events.emit(Events.SCORE_HIGH_SCORE, this._highScore);
        events.emit(Events.SCORE_TOTAL_POINTS, this._totalScore);
    }

    milesIncrement(total: number) {
        const previousLevel = this._levelNumber;
        this._totalMiles += total;
        this._levelNumber = Levels.getLevelNumberFromMiles(this._totalMiles);
        if (previousLevel !== this._levelNumber) {
            this._level = Levels.getLevel(this._levelNumber);
            events.emit(Events.SCORE_TOTAL_LEVEL, this._levelNumber);
        }
        events.emit(Events.SCORE_TOTAL_MILES, this._totalMiles);
    }

    getLevel(): Level {
        return this._level;
    }
}

export  {Score};
