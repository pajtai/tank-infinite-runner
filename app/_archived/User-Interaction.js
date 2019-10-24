import { EVENT, events } from './events';
import { Highlight } from './pieces-misc/Highlight';
import { app } from './app';

class UserInteraction {
  constructor() {
    this._highlight = false;
    this.highlight = this.highlight.bind(this);
    events.on(EVENT.HIGHLIGHT, this.highlight);

    this.highlightOff = this.highlightOff.bind(this);
    events.on(EVENT.HIGHLIGHT_OFF, this.highlightOff);
  }

  highlight(event) {
    const position = event.position;
    if (!this._highlight && event.team === 0) {
      this._highlight = new Highlight(position.x, position.y, 256);
      this._highlight.addToParent(app.stage);
    }
  }

  highlightOff() {
    this._highlight && this._highlight.destroy();
    this._highlight = false;
  }
}

export { UserInteraction };
