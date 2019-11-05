import {Sprite} from 'pixi.js';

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

export { createSpriteFromImage, isBetweenInclusive, randomIntFromInterval };
