import {Container, Sprite} from 'pixi.js';

import * as base from '../images/towerDefense_tile269.png';
import * as turret from '../images/towerDefense_tile292.png';
import {createSpriteFromImage} from '../utils';
import {Events, events} from '../events';
import {Directions} from '../user-interaction';

class KeyState {
    LEFT_PRESSED: boolean = false;
    UP_PRESSED: boolean = false;
    RIGHT_PRESSED: boolean = false;
    DOWN_PRESSED: boolean = false;
}
class Tank {
    public readonly container: Container;

    private readonly base: Sprite;
    private readonly turret: Sprite;

    private vx: number = 0;
    private vy: number = 0;
    private readonly speed: number = 0.2;

    constructor(x: number, y: number) {
        this.container = new Container();
        this.container.rotation = Math.PI * 1.5;
        this.container.x = x;
        this.container.y = y;

        this.base = createSpriteFromImage(base, 0, 0);
        this.base.anchor.set(0.5, 0.5);
        this.turret = createSpriteFromImage(turret, 0, 0);
        this.turret.anchor.set(0.5, 0.5);

        this.container.addChild(this.base);
        this.container.addChild(this.turret);

        this.movement = this.movement.bind(this);
        this.tick = this.tick.bind(this);

        events.on(Events.MOVEMENT, this.movement);
        events.on(Events.TICK, this.tick);
    }

    addToParent(parent: Container) {
        parent.addChild(this.container);
    }

    removeFromParent(parent: Container) {
        parent.removeChild(this.container);
    }

    movement(direction: Directions) {
        switch (direction) {
            case Directions.GO_LEFT:
                this.vx = -this.speed;
                break;
            case Directions.GO_UP:
                this.vy = -this.speed;
                break;
            case Directions.GO_RIGHT:
                this.vx = this.speed;
                break;
            case Directions.GO_DOWN:
                this.vy = this.speed;
                break;
            case Directions.STOP_LEFT:
                this.vx = 0;
                break;
            case Directions.STOP_UP:
                this.vy = 0;
                break;
            case Directions.STOP_RIGHT:
                this.vx = 0;
                break;
            case Directions.STOP_DOWN:
                this.vy = 0;
                break;
        }
    }

    tick(delta: number) {
        this.container.x += (delta * this.vx);
        this.container.y += (delta * this.vy);
    }
}

export { Tank };
