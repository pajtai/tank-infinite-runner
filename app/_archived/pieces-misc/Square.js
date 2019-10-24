import { Graphics } from 'pixi.js';
import { Piece } from '../pieces-players/Piece';

class Square extends Piece {
  constructor(x = 0, y = 0) {
    super();
    const square = new Graphics();
    square
      .moveTo(0, 0)
      .beginFill(0xafffaf, 0.2)
      .drawRect(-32, -32, 64, 64);
    this._boundingContainer = this._hitContainer = square;
    this._hitContainer.x = x;
    this._hitContainer.y = y;
  }
}

export { Square };
