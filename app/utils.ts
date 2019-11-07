import {Point, Sprite} from 'pixi.js';
import {View} from './views/View';

function createSpriteFromImage(image : any, x: number=0, y: number=0) {
    const sprite: Sprite = Sprite.from(image);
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

function toPoint(view: View): Point {
    return new Point(view.x, view.y);
}

export { createSpriteFromImage, distanceBetweenPoints, isBetweenInclusive, randomIntFromInterval, toPoint };
