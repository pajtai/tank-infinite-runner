import {Container} from 'pixi.js';

import {isBetweenInclusive} from '../utils';

interface Boundary {
    top: boolean,
    right: boolean,
    bottom: boolean,
    left: boolean
}

class CameraView {
    private readonly x1: number;
    private readonly x2: number;
    private y1: number;
    private y2: number;
    private readonly width: number;
    private readonly height: number;

    constructor(x1: number, y1: number, x2: number, y2: number) {
        this.x1 = x1;
        this.y1 = y1;
        this.x2 = x2;
        this.y2 = y2;

        this.width = x2 - x1;
        this.height = y2 - y1;
    }

    updateTopBoundary(y: number) {
       this.y1 = y;
       this.y2 = y + this.height;
    }

    // Tank is center anchored
    doesContain(container: Container) {
        const x = container.x;
        const y = container.y;
        return isBetweenInclusive(x, this.x1, this.x2) && isBetweenInclusive(y, this.y1, this.y2);
    }

    offCamera(container: Container): Boundary {
        const x = container.x;
        const y = container.y;
        return {
            top: y < this.y1,
            right: x > this.x2,
            bottom: y > this.y2,
            left: x < this.x1
        };
    }
}


const cameraView = new CameraView(0, 0, window.innerWidth, window.innerHeight);
export {cameraView, Boundary};
