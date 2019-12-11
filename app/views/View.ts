import {Container, Graphics} from 'pixi.js';

class View {

    public container: Container;
    public hitContainer: Graphics;

    constructor(x: number, y: number, container: Container= new Container()) {
        this.container = container;
        this.container.x = x;
        this.container.y = y;
    }

    addToParent(parent: Container) {
        parent.addChild(this.container);
    }

    removeFromParent(parent: Container) {
        parent.removeChild(this.container);
    }

    destroy() {
        this.container.destroy();
    }

    get x() {
        return this.container.x;
    }

    get y() {
        return this.container.y;
    }

    get width() {
        return this.container.width;
    }

    get height() {
        return this.container.height;
    }

    get rotation() {
        return this.container.rotation;
    }
}

export {View};
