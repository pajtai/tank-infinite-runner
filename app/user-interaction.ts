import {events, Events} from './Events';

enum Directions {
    GO_LEFT,
    GO_UP,
    GO_RIGHT,
    GO_DOWN,
    STOP_LEFT,
    STOP_UP,
    STOP_RIGHT,
    STOP_DOWN,
    SHOOT_LEFT,
    SHOOT_UP,
    SHOOT_RIGHT,
    SHOOT_DOWN
}

class UserInteraction {
    constructor() {
        this.downListener = this.downListener.bind(this);
        this.upListener = this.upListener.bind(this);
    }

    start() {
        window.addEventListener(
            'keydown', this.downListener, false
        );
        window.addEventListener(
            'keyup', this.upListener, false
        );
    }

    downListener(event: KeyboardEvent) {
        let direction: Directions = null;
        switch (event.key) {
            case 'ArrowLeft':
                direction = Directions.GO_LEFT;
                break;
            case 'ArrowUp':
                direction = Directions.GO_UP;
                break;
            case 'ArrowRight':
                direction = Directions.GO_RIGHT;
                break;
            case 'ArrowDown':
                direction = Directions.GO_DOWN;
                break;
            case 'w':
                direction = Directions.SHOOT_UP;
                break;
            case 'd':
                direction = Directions.SHOOT_RIGHT;
                break;
            case 's':
                direction = Directions.SHOOT_DOWN;
                break;
            case 'a':
                direction = Directions.SHOOT_LEFT;
                break

        }
        if (direction !== null) {
            events.emit(Events.MOVEMENT, direction);
        }
    }

    upListener(event: KeyboardEvent) {
        let direction: Directions = null;
        switch (event.key) {
            case 'ArrowLeft':
                direction = Directions.STOP_LEFT;
                break;
            case 'ArrowUp':
                direction = Directions.STOP_UP;
                break;
            case 'ArrowRight':
                direction = Directions.STOP_RIGHT;
                break;
            case 'ArrowDown':
                direction = Directions.STOP_DOWN;
                break;
        }
        if (direction !== null) {
            events.emit(Events.MOVEMENT, direction);
        }
    }
}

const userInteraction = new UserInteraction();

export {userInteraction, Directions};
