// TODO: rename to whatever tanks shoot out
import {Container} from 'pixi.js';

import {events, Events, EventsShoot} from '../events';

import * as BULLET from '../images/towerDefense_tile272.png';
import {createSpriteFromImage} from '../utils';

class Bullet {
    private readonly container: Container;
    private readonly speed: number = 0.5;
    private readonly vx: number;
    private readonly vy: number;

    constructor(initial: EventsShoot) {
        this.container = createSpriteFromImage(BULLET, initial.x, initial.y);
        this.vx = Math.cos(initial.trajectory) * this.speed;
        this.vy = Math.sin(initial.trajectory) * this.speed;

        this.tick = this.tick.bind(this);
        events.on(Events.TICK, this.tick);
    }

    tick(delta: number) {
        this.container.x += this.vx * delta;
        this.container.y += this.vy * delta;
    }

    // TODO: mix this method in wherever it appears
    addToParent(parent: Container) {
        parent.addChild(this.container);
    }
}

export {Bullet};
