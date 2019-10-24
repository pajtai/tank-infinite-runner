import { grid } from '../models/grid';

class Piece {
  addToParent(parent) {
    parent.addChild(this._boundingContainer);
  }

  get hitCenter() {
    return {
      x: this._boundingContainer.x,
      y: this._boundingContainer.y
    };
  }

  get hitCell() {
    return grid.getColumnAndRow(this.hitCenter);
  }

  get hitRectangle() {
    const xCenter = this._boundingContainer.x;
    const yCenter = this._boundingContainer.y;
    const width = this._hitContainer.width;
    const height = this._hitContainer.height;

    return {
      x: xCenter - width / 2,
      y: yCenter - height / 2,
      width: this._hitContainer.width,
      height: this._hitContainer.height
    };
  }
}

export { Piece };
