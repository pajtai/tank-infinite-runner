import {Movement} from './UserInteraction';

abstract class Keyboard {
    protected abstract value: string;

    protected _isUp: boolean;
    protected _isDown: boolean;
    protected _movement: Movement;

    constructor(movement: Movement) {
        this._movement = movement;
        this._isDown = false;
        this._isUp = true;
        this.downHandler = this.downHandler.bind(this);
        this.upHandler = this.upHandler.bind(this);
        this.subscribe();
    }

    abstract press(): void;

    abstract release(): void;

    downHandler (event: KeyboardEvent) {
        if (event.key === this.value) {
            if (this._isUp && this.press) {
                this.press();
            }
            this._isDown = true;
            this._isUp = false;
            event.preventDefault();
        }
    }

    upHandler(event: KeyboardEvent) {
        if (event.key === this.value) {
            if (this._isDown && this.release) {
                this.release();
            }
            this._isDown = false;
            this._isUp = true;
            event.preventDefault();
        }
    }

    subscribe() {
        window.addEventListener(
            'keydown', this.downHandler, false
        );
        window.addEventListener(
            'keyup', this.upHandler, false
        );
    }


    unsubscribe() {
        window.removeEventListener('keydown', this.downHandler);
        window.removeEventListener('keyup', this.upHandler);
    }
}

export {Keyboard};
