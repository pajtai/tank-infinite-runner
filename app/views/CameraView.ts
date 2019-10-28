import {Tank} from './Tank';
import {isBetweenInclusive} from '../utils';

class CameraView {
    private x1: number;
    private x2: number;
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
    doesContain(tank: Tank) {
        const x = tank.container.x;
        const y = tank.container.y;
        return isBetweenInclusive(x, this.x1, this.x2) && isBetweenInclusive(y, this.y1, this.y2);
    }
}

export {CameraView};
