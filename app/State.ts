import {UserInteraction} from './controllers/UserInteraction';
import {Terrain} from './views/terrain';
import {Grid} from './collections/grid';
import {Engine} from './Engine';
import {Events, events} from './Events';
import {Score} from './models/Score';

enum States {
    PLAYING,
    STOPPED
}

class State {

    private static  _state: State = null;
    public state: States = States.STOPPED;

    static getInstance() {
        if (!State._state) {
            State._state = new State();
        }
        return State._state;
    }

    startGame() {
        UserInteraction.getInstance().start();
        Score.getInstance().start();
        Terrain.getInstance().start();
        Grid.getInstance().generateInitialLandscape();
        Engine.getInstance().start();

        const splash = document.getElementById('splash');
        splash.style.display = 'none';

        this.continueGame = this.continueGame.bind(this);
        this.restartGame = this.restartGame.bind(this);

        events.on(Events.GAME_CONTINUE, this.continueGame);
        events.on(Events.GAME_RESTART, this.restartGame);
    }

    continueGame() {
        events.emit(Events.BULLETS_CLEAR);
        Terrain.getInstance().clearObstructions();
        Score.getInstance().clearPoints();
        this.state = States.PLAYING;
    }

    restartGame() {
        Score.getInstance().clearLevels();
        this.continueGame();
    }
}

export {State, States};
