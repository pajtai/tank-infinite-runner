import {Text} from 'pixi.js';
import {app} from '../app';
import {Events, events} from '../events';

class GameOver {
    constructor() {
        this.gameOver = this.gameOver.bind(this);
        events.on(Events.GAME_OVER, this.gameOver);
    }
    gameOver() {
        const text = new Text('Game Over', {fill: 0xFF8811, fontFamily: 'Helvetica', fontSize: '40px'});
        text.anchor.set(0.5, 0.5);
        text.x = window.innerWidth / 2;
        text.y = window.innerHeight / 2;
        app.stage.addChild(text);
    }
}

export {GameOver};
