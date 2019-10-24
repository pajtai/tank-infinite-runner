class Pieces {
  constructor() {
    this.pieces = [];
  }

  add(piece) {
    this.pieces.push(piece);
  }

  remove(piece) {
    this.pieces.splice(this.pieces.indexOf(piece), 1);
  }

  forEach(cb) {
    this.pieces.forEach(cb);
  }

  enemiesOf(friendly) {
    return this.pieces.filter(piece => piece.team !== friendly.team);
  }
}

const pieces = new Pieces();
export { pieces };
