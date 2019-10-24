import { Sprite } from 'pixi.js';
import { events, EVENT } from './events';

class Background {
  constructor(width, height) {
    const bg = new Sprite();
    bg.x = 0;
    bg.y = 0;
    bg.width = width;
    bg.height = height;
    bg.interactive = true;
    bg.on(EVENT.MOUSEDOWN, event => this.mousedown(event));
    this.sprite = bg;
  }

  mousedown() {
    console.log('background click');
    events.emit(EVENT.HIGHLIGHT_OFF);
  }
}

const background = new Background(window.innerWidth, window.innerHeight);

export { background };
