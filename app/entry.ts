import './index.html';
import { app } from './app';

import {State} from './State';
import {Spritesheet} from 'pixi.js';
import * as SHEET from './images/images.png';
import {UserInteraction} from './controllers/UserInteraction';
const data = require('./images/images.json');
const progressDiv = document.getElementById('loading-progress');

document.addEventListener('DOMContentLoaded', () => {
    window.focus();
    UserInteraction.getInstance().start();
});

app.loader.on('progress', () => {
    const progress = app.loader.progress;
    progressDiv.innerText = `${Math.floor(progress)}%`;
});

app.loader.add('SHEET', SHEET)
    .load(() => {
        const sheet = new Spritesheet(app.loader.resources.SHEET.texture.baseTexture, data);
        sheet.parse((textures) => {
            Object.assign(app.loader.resources, textures);
            State.getInstance().startGame()
        });
    });

