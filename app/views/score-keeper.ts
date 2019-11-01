import {Text} from 'pixi.js';

import {app} from '../app';
import {Events, events} from '../events';

class ScoreKeeper {
    private readonly text: Text;

    constructor() {
        this.text = new Text('Score: 0', {fill: 0xFFFFFF, fontFamily: 'Helvetica', fontSize: '40px'});
        this.text.x = 0;
        this.text.y = 0;
        app.stage.addChild(this.text);

        this.scoreTotal = this.scoreTotal.bind(this);

        events.on(Events.SCORE_TOTAL, this.scoreTotal);
    }

    scoreTotal(total: number) {
        this.text.text = `Score: ${total}`;
    }
}

export {ScoreKeeper};
