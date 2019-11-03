import {Text} from 'pixi.js';

import {app} from '../app';
import {Events, events} from '../events';

class ScoreKeeper {
    private readonly text: Text;
    private _totalScore = 0;
    private _totalMiles = 0;
    private _level = 0;

    constructor() {
        this.text = new Text('Score: 0\nMiles: 0\nLevel: 0', {fill: 0xFFFFFF, fontFamily: 'Helvetica', fontSize: '40px'});
        this.text.x = 0;
        this.text.y = 0;
        app.stage.addChild(this.text);

        this.points = this.points.bind(this);
        this.miles = this.miles.bind(this);
        this.level = this.level.bind(this);
        this.tick = this.tick.bind(this);

        events.on(Events.TICK, this.tick);
        events.on(Events.SCORE_TOTAL_POINTS, this.points);
        events.on(Events.SCORE_TOTAL_MILES, this.miles);
        events.on(Events.SCORE_TOTAL_LEVEL, this.level);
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
    }
}

export {ScoreKeeper};
