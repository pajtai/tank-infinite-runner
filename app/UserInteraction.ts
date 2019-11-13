import {events, Events} from './Events';
// @ts-ignore
import joystick from 'nipplejs';

interface Movement {
    x: number,
    y: number,
    force: number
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
        this.downListener = this.downListener.bind(this);
        this.upListener = this.upListener.bind(this);


        this.joystickMove = this.joystickMove.bind(this);
        this.gameOver = this.gameOver.bind(this);
        this.createJoysticks = this.createJoysticks.bind(this);

        this.createJoysticks();

        events.on(Events.GAME_OVER, this.gameOver);
        events.on(Events.GAME_RESTART, this.createJoysticks);
        events.on(Events.GAME_CONTINUE, this.createJoysticks);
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

    start() {
        window.addEventListener(
            'keydown', this.downListener, false
        );
        window.addEventListener(
            'keyup', this.upListener, false
        );
    }

    downListener(event: KeyboardEvent) {
        let emitMovement = false;
        let emitShooting = false;
        switch (event.key) {
            case 'ArrowLeft':
                this._movement.x = -1;
                this._movement.force = 1;
                emitMovement = true;
                break;
            case 'ArrowUp':
                this._movement.y = -1;
                this._movement.force = 1;
                emitMovement = true;
                break;
            case 'ArrowRight':
                this._movement.x = 1;
                this._movement.force = 1;
                emitMovement = true;
                break;
            case 'ArrowDown':
                this._movement.y = 1;
                this._movement.force = 1;
                emitMovement = true;
                break;
            case 'w':
                this._shooting.y = -1;
                emitShooting = true;
                break;
            case 'd':
                this._shooting.x = 1;
                emitShooting = true;
                break;
            case 's':
                this._shooting.y = 1;
                emitShooting = true;
                break;
            case 'a':
                this._shooting.x = -1;
                emitShooting = true;
                break

        }
        // TODO: add auto shooting vs relying on this?
        if (emitMovement) {
            events.emit(Events.TANK_MOVE, this._movement);
        }
        if (emitShooting) {
            events.emit(Events.TANK_SHOOT, this._shooting);
        }
    }

    // todo must break direction into 2 , so shooting is independent
    upListener(event: KeyboardEvent) {
        let emitMovement = false;
        switch (event.key) {
            case 'ArrowLeft':
                this._movement.x = 0;
                this._movement.force = 0;
                emitMovement = true;
                break;
            case 'ArrowUp':
                this._movement.y = 0;
                this._movement.force = 0;
                emitMovement = true;
                break;
            case 'ArrowRight':
                this._movement.x = 0;
                this._movement.force = 0;
                emitMovement = true;
                break;
            case 'ArrowDown':
                this._movement.y = 0;
                this._movement.force = 0;
                emitMovement = true;
                break;
            case 'w':
                this._shooting.y = 0;
                break;
            case 'd':
                this._shooting.x = 0;
                break;
            case 's':
                this._shooting.y = 0;
                break;
            case 'a':
                this._shooting.x = 0;
                break

        }
        if (emitMovement) {
            events.emit(Events.TANK_MOVE, this._movement);
        }
        // if (emitShooting) {
        //     events.emit(Events.TANK_SHOOT, this._shooting);
        // }
    }
}

export {UserInteraction, Movement};
