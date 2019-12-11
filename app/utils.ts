import {Container, Point, Sprite, Texture} from 'pixi.js';
import {View} from './views/View';

function createSpriteFromTexture(image : Texture, x: number=0, y: number=0) {
    const sprite: Sprite = new Sprite(image);
    sprite.x = x;
    sprite.y = y;
    return sprite;
}

function isBetweenInclusive(toTest: number, lower: number, upper: number) {
    return (toTest >= lower) && (toTest <= upper);
}

function randomIntFromInterval(min: number, max: number) {
    return Math.floor(Math.random() * (max - min + 1) + min);
}

function distanceBetweenPoints(point1: Point, point2: Point) {
    const dx = point1.x - point2.x;
    const dy = point1.y - point2.y;
    return Math.sqrt(Math.pow(dx, 2) + Math.pow(dy, 2));
}

function pointIsInsideRectangle(point: Point, rectangle: Container) {
    const hw = rectangle.width / 2;
    const hh = rectangle.height / 2;
    return  (point.x > rectangle.x - hw) &&
            (point.x < rectangle.x + hw) &&
            (point.y > rectangle.y - hh) &&
            (point.y < rectangle.y + hh);
}

function toPoint(view: View): Point {
    return new Point(view.x, view.y);
}


function isLeftOf(lineA: Point, lineB: Point, c: Point){
    return ((lineB.x - lineA.x)*(c.y - lineA.y) - (lineB.y - lineA.y)*(c.x - lineA.x)) > 0;
}

export { isLeftOf, createSpriteFromTexture, distanceBetweenPoints, isBetweenInclusive, pointIsInsideRectangle, randomIntFromInterval, toPoint };
