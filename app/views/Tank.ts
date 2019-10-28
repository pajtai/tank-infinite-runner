import {Container, Sprite} from 'pixi.js';

import * as base from '../images/towerDefense_tile269.png';
import * as turret from '../images/towerDefense_tile292.png';
import {createSpriteFromImage} from '../utils';

class Tank {
    private readonly container: Container;
    private readonly base: Sprite;
    private readonly turret: Sprite;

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
    }

    addToParent(parent: Container) {
        parent.addChild(this.container);
    }
}

export { Tank };
