import { Application } from 'pixi.js';

const app = new Application({
    width: window.innerWidth,
    height: window.innerHeight,
    antialias: true
});

// app.renderer.resize(3000,3000)

export { app };
