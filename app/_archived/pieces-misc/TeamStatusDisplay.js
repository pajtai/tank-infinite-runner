import { Container, Graphics, Text } from 'pixi.js';

import { Piece } from '../pieces-players/Piece';

class TeamStatusDisplay extends Piece {
  constructor(x, y, funds) {
    super();
    this._funds = funds;

    const fundsText = new Text(`$${funds}`, { fill: 0xffffff });
    fundsText.x = 32;
    fundsText.y = 16;
    this._fundsText = fundsText;

    const display = new Graphics();
    display
      .moveTo(0, 0)
      .beginFill(0x0205ff, 0.3)
      .drawRect(0, 0, 256, 64);
    this._boundingContainer = new Container();
    this._boundingContainer.addChild(display);
    this._boundingContainer.addChild(this._fundsText);
    this._boundingContainer.x = x;
    this._boundingContainer.y = y;
  }

  set funds(funds) {
    this._funds = funds;
    this._fundsText.text = `$${funds}`;
  }

  get funds() {
    return this._funds;
  }
}

export { TeamStatusDisplay };
