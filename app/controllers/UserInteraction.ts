import {events, Events} from '../Events';
import {Keyboard} from './Keyboard';
// @ts-ignore
import joystick from 'nipplejs';

interface Movement {
    x: number,
    y: number,
    force: number
}

class UpKey extends Keyboard {
    protected value: string = 'ArrowUp';

    press(): void {
        this._movement.y = -1;
        this._movement.force = 1;
        events.emit(Events.TANK_MOVE, this._movement);
    }

    release(): void {
        this._movement.y = 0;
        if (!this._movement.x) {
            this._movement.force = 0;
        }
        events.emit(Events.TANK_MOVE, this._movement);
    }

}

class DownKey extends Keyboard {
    protected value: string = 'ArrowDown';

    press(): void {
        this._movement.y = 1;
        this._movement.force = 1;
        events.emit(Events.TANK_MOVE, this._movement);
    }

    release(): void {
        this._movement.y = 0;
        if (!this._movement.x) {
            this._movement.force = 0;
        }
        events.emit(Events.TANK_MOVE, this._movement);
    }

}

class RightKey extends Keyboard {
    protected value: string = 'ArrowRight';

    press(): void {
        this._movement.x = 1;
        this._movement.force = 1
        events.emit(Events.TANK_MOVE, this._movement);
    }

    release(): void {
        this._movement.x = 0;
        if (!this._movement.y) {
            this._movement.force = 0;
        }
        events.emit(Events.TANK_MOVE, this._movement);
    }
}

class LeftKey extends Keyboard {
    protected value: string = 'ArrowLeft';

    press(): void {
        this._movement.x = -1;
        this._movement.force = 1;
        events.emit(Events.TANK_MOVE, this._movement);
    }

    release(): void {
        this._movement.x = 0;
        if (!this._movement.y) {
            this._movement.force = 0;
        }
        events.emit(Events.TANK_MOVE, this._movement);
    }
}

class ShootUpKey extends Keyboard {
    protected value: string = 'w';

    press(): void {
        this._movement.y = -1;
        this._movement.force = 1;
        events.emit(Events.TANK_SHOOT, this._movement);
    }

    release(): void {
        this._movement.y = 0;
        if (!this._movement.x) {
            this._movement.force = 0;
        }
        events.emit(Events.TANK_SHOOT, this._movement);
    }
}

class ShootDownKey extends Keyboard {
    protected value: string = 's';

    press(): void {
        this._movement.y = 1;
        this._movement.force = 1;
        events.emit(Events.TANK_SHOOT, this._movement);
    }

    release(): void {
        this._movement.y = 0;
        if (!this._movement.x) {
            this._movement.force = 0;
        }
        events.emit(Events.TANK_SHOOT, this._movement);
    }
}

class ShootRightKey extends Keyboard {
    protected value: string = 'd';

    press(): void {
        this._movement.x = 1;
        this._movement.force = 1;
        events.emit(Events.TANK_SHOOT, this._movement);
    }

    release(): void {
        this._movement.x = 0;
        if (!this._movement.y) {
            this._movement.force = 0;
        }
        events.emit(Events.TANK_SHOOT, this._movement);
    }
}

class ShootLeftKey extends Keyboard {
    protected value: string = 'a';

    press(): void {
        this._movement.x = -1;
        this._movement.force = 1;
        events.emit(Events.TANK_SHOOT, this._movement);
    }

    release(): void {
        this._movement.x = 0;
        if (!this._movement.y) {
            this._movement.force = 0;
        }
        events.emit(Events.TANK_SHOOT, this._movement);
    }
}

class UserInteraction {
    private _joysticks: any;

    private _movement: Movement = {x: 0, y: 0, force: 0};
    private _shooting: Movement = {x: 0, y: 0, force: 0};

    private static _userInteraction: UserInteraction;
    private _joysticksArray: any = [];

    static getInstance() {
        if (!UserInteraction._userInteraction) {
            UserInteraction._userInteraction = new UserInteraction();
        }
        return UserInteraction._userInteraction;
    }

    constructor() {
        this.joystickMove = this.joystickMove.bind(this);
        this.gameOver = this.gameOver.bind(this);
        this.createJoysticks = this.createJoysticks.bind(this);

        events.on(Events.GAME_OVER, this.gameOver);
        events.on(Events.GAME_RESTART, this.createJoysticks);
        events.on(Events.GAME_CONTINUE, this.createJoysticks);
    }

    start() {
        this.createJoysticks();

        new UpKey(this._movement);
        new DownKey(this._movement);
        new LeftKey(this._movement);
        new RightKey(this._movement);

        new ShootUpKey(this._shooting);
        new ShootDownKey(this._shooting);
        new ShootLeftKey(this._shooting);
        new ShootRightKey(this._shooting);
    }

    createJoysticks() {
        this._joysticks = joystick.create({
            multitouch: true,
            maxNumberOfNipples: 2
        });
        this._joysticks.on('added', (evt: any, joystick: any) => {
            joystick.on('move', this.joystickMove);
            this._joysticksArray.push(joystick);
        });
    }

    gameOver() {
        this._joysticks.destroy();
        this._joysticksArray.forEach((joystick: any) => {
            joystick && joystick.destroy();
        });
        this._joysticksArray = [];
        events.emit(Events.TANK_MOVE, {
            x: 0, y: 0, force: 0
        });
        events.emit(Events.TANK_SHOOT, {
            x: 0, y: 0, force: 0
        });
    }

    joystickMove(evt: any, data: any) {
        const event =data.position.x <= window.innerWidth/2 ? Events.TANK_SHOOT : Events.TANK_MOVE;
        if (data.force > 0.5 && data.angle && data.angle.radian) {
            const radian = data.angle.radian;
            events.emit(event, {
                x: Math.cos(radian),
                y: -Math.sin(radian),
                force: data.force
            });
        } else {
            events.emit(event, {
                x: 0,
                y: 0,
                force: 0
            });
        }
    }
}

export {UserInteraction, Movement};
