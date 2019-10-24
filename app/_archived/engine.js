import { UserInteraction, userInteraction } from './User-Interaction';
import { background } from './background';
import { pieces } from './models/pieces';
import { time } from './models/time';
import { EVENT, events } from './events';

import { app } from './app';
import { PlayerEnemy } from './state/PlayerEnemy';
import { PlayerSelf } from './state/PlayerSelf';

class Engine {
  constructor() {
    this.width = window.innerWidth;
    this.height = window.innerHeight;
    events.on(EVENT.GAME_OVER, () => this.gameOver());
  }

  add(piece) {
    pieces.add(piece);
    piece.addToParent(app.stage);
  }

  makeInteractive() {
    app.stage.interactive = true;
    app.stage.addChild(background.sprite);
  }

  gameOver() {
    app.stop();
    console.log('game over');
  }

  start() {
    document.body.appendChild(app.view);
    time.markTime();

    new UserInteraction();
    new PlayerSelf();
    new PlayerEnemy();

    app.ticker.add(() => {
      time.markTime();
      events.emit(EVENT.TICK);
    });
  }
}

const engine = new Engine();

export { engine };
