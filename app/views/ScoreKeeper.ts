import {Text} from 'pixi.js';

import {app} from '../app';
import {Events, events} from '../Events';
const pkg = require('../../package.json');
const version = pkg.version;

class ScoreKeeper {
    private readonly text: Text;
    private readonly textHighScore: Text;
    private _totalScore = 0;
    private _totalMiles = 0;
    private _highScore = 0;
    private _level = 0;
    private _fontSize = '20px';

    constructor() {
        this.text = new Text('Score: 0\nMiles: 0\nLevel: 0', {fill: 0xFFFFFF, fontFamily: 'Helvetica', fontSize: this._fontSize});
        this.text.x = 0;
        this.text.y = 0;
        app.stage.addChild(this.text);

        this.textHighScore = new Text('High Score: 0', {fill: 0xFFFFFF, fontFamily: 'Helvetica', fontSize: this._fontSize});
        this.textHighScore.x = window.innerWidth - this.textHighScore.width;
        this.textHighScore.y = 0;
        app.stage.addChild(this.textHighScore);

        const versionText = new Text(`v${version}`, {fill: 0xFFFFFF, fontFamily: 'Helvetica', fontSize: '10px'});
        versionText.y = window.innerHeight - versionText.height;
        versionText.x = window.innerWidth - versionText.width;
        app.stage.addChild(versionText);

        this.points = this.points.bind(this);
        this.miles = this.miles.bind(this);
        this.level = this.level.bind(this);
        this.tick = this.tick.bind(this);
        this.highScore = this.highScore.bind(this);

        events.on(Events.TICK, this.tick);
        events.on(Events.SCORE_HIGH_SCORE, this.highScore);
        events.on(Events.SCORE_TOTAL_POINTS, this.points);
        events.on(Events.SCORE_TOTAL_MILES, this.miles);
        events.on(Events.SCORE_TOTAL_LEVEL, this.level);
    }

    highScore(points: number) {
        this._highScore = points;
    }

    points(points: number) {
        this._totalScore = points;
    }

    miles(miles: number) {
        this._totalMiles = miles;
    }

    level(level: number) {
        this._level = level;
    }

    tick() {
        this.text.text = `Score: ${this._totalScore} \nMiles: ${this._totalMiles.toFixed(2)}\nLevel ${this._level}`;

        this.textHighScore.text = `High Score: ${this._highScore}`;
        this.textHighScore.x = window.innerWidth - this.textHighScore.width;
    }
}

export {ScoreKeeper};
