import {Sprite, Text} from 'pixi.js';
import {app} from '../app';
import {Events, events} from '../Events';

class GameOver {
    private _text: Text;
    private _choice: Sprite;

    constructor() {
        this.gameOver = this.gameOver.bind(this);
        events.on(Events.GAME_OVER, this.gameOver);
    }
    gameOver() {
        this._text = new Text('Game Over', {fill: 0xFFAA55, fontFamily: 'Helvetica', fontSize: '40px'});
        this._text.anchor.set(0.5, 0.5);
        this._text.x = window.innerWidth / 2;
        this._text.y = window.innerHeight / 2;
        app.stage.addChild(this._text);

        this._choice = new Sprite(null);
        this._choice.anchor.set(0.5, 0.5);
        this._choice.y = window.innerHeight / 2 + this._text.height + 4;
        this._choice.x = window.innerWidth / 2;

        const keepGoing = new Text('Continue', {fill: 0xFF8811, fontFamily: 'Helvetica', fontSize: '30px'});
        keepGoing.x = -keepGoing.width - 16;
        keepGoing.interactive = true;

        const restart = new Text('Start Over', {fill: 0xFF8811, fontFamily: 'Helvetica', fontSize: '30px'});
        restart.x = 16;
        restart.interactive = true;

        this._choice.addChild(keepGoing);
        this._choice.addChild(restart);

        keepGoing.on('click', () => {
            this.destroy();
            events.emit(Events.GAME_CONTINUE);
        });
        restart.on('click', () => {
            this.destroy();
            events.emit(Events.GAME_RESTART);
        });

        keepGoing.on('tap', () => {
            this.destroy();
            events.emit(Events.GAME_CONTINUE);
        });
        restart.on('tap', () => {
            this.destroy();
            events.emit(Events.GAME_RESTART);
        });

        app.stage.addChild(this._choice);
    }
    private destroy() {
        if (this._choice) {
            this._choice.destroy();
            this._choice = null;
        }
        if (this._text) {
            this._text.destroy();
            this._text = null;
        }
    }
}

export {GameOver};
