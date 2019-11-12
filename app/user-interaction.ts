import {events, Events} from './Events';
import joystick from 'nipplejs';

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
    SHOOT_DOWN,
    SHOOT_STOP_LEFT,
    SHOOT_STOP_UP,
    SHOOT_STOP_RIGHT,
    SHOOT_STOP_DOWN
}

class UserInteraction {
    private _joysticks: any;
    private lastDirection: Directions = null;

    constructor() {
        this.downListener = this.downListener.bind(this);
        this.upListener = this.upListener.bind(this);
        this._joysticks = joystick.create({
            multitouch: false,
            maxNumberOfNipples: 1
        });
        // force 1 is full speed
        this.joystickMove = this.joystickMove.bind(this);
        this._joysticks.on('added', (evt: any, joystick: any) => {
            joystick.on('move', this.joystickMove);
        });
    }

    joystickMove(evt: any, data: any) {
            events.emit(Events.MOVEMENT, Directions.STOP_UP);
            events.emit(Events.MOVEMENT, Directions.STOP_RIGHT);
            events.emit(Events.MOVEMENT, Directions.STOP_DOWN);
            events.emit(Events.MOVEMENT, Directions.STOP_LEFT);
        if (data.force > 0.5 && data.direction) {
            switch (data.direction.angle) {
                case 'up':
                    events.emit(Events.MOVEMENT, Directions.GO_UP);
                    break;
                case 'right':
                    events.emit(Events.MOVEMENT, Directions.GO_RIGHT);
                    break;
                case 'down':
                    events.emit(Events.MOVEMENT, Directions.GO_DOWN);
                    break;
                case 'left':
                    events.emit(Events.MOVEMENT, Directions.GO_LEFT);
                    break;
            }
        }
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

    // todo must break direction into 2 , so shooting is independent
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
            case 'w':
                direction = Directions.SHOOT_STOP_UP;
                break;
            case 'd':
                direction = Directions.SHOOT_STOP_RIGHT;
                break;
            case 's':
                direction = Directions.SHOOT_STOP_DOWN;
                break;
            case 'a':
                direction = Directions.SHOOT_STOP_LEFT;
                break;
        }
        if (direction !== null) {
            events.emit(Events.MOVEMENT, direction);
        }
    }
}

const userInteraction = new UserInteraction();

export {userInteraction, Directions};
