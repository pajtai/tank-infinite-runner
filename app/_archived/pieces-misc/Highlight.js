import { grid } from '../models/grid';
import { Piece } from '../pieces-players/Piece';
import { EVENT, events } from '../events';
import { Square } from './Square';
import { Container } from 'pixi.js';

class Highlight extends Piece {
  constructor(x, y, radius) {
    super();

    this._boundingContainer = new Container();
    this._boundingContainer.x = x;
    this._boundingContainer.y = y;
    this._boundingContainer.interactive = true;
    this.radius = radius;

    const map = [
      [0, 1, 1, 1, 0],
      [1, 1, 1, 1, 1],
      [1, 1, 0, 1, 1],
      [1, 1, 1, 1, 1],
      [0, 1, 1, 1, 0]
    ];

    const width = 64;
    map.forEach((row, rowIndex) => {
      row.forEach((column, columnIndex) => {
        if (column) {
          const square = new Square(
            (columnIndex - 2) * width,
            (rowIndex - 2) * width
          );
          square.addToParent(this._boundingContainer);
        }
      });
    });
    this.mousedown = this.mousedown.bind(this);
    this._boundingContainer.on(EVENT.MOUSEDOWN, this.mousedown);
  }

  mousedown(event) {
    const global = event.data.global;
    events.emit(EVENT.TOWER_REQUEST, {
      team: 0,
      position: global
    });
  }

  destroy() {
    this._boundingContainer.off(EVENT.MOUSEDOWN, this.mousedown);
    this._boundingContainer.destroy();
  }
}

export { Highlight };
