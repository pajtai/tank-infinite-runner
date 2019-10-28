import {Sprite} from "pixi.js";

function createSpriteFromImage(image : any, x: number, y: number) {
    const sprite: Sprite = Sprite.from(image);
    sprite.x = x;
    sprite.y = y;
    return sprite;
}

function randomIntFromInterval(min: number, max: number) {
    return Math.floor(Math.random() * (max - min + 1) + min);
}

export { createSpriteFromImage, randomIntFromInterval };
