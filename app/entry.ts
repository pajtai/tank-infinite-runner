import './index.html';
import { app } from './app';
import { Engine } from './engine';
import { Grid } from './collections/grid';
import { Terrain } from './views/terrain';
import {userInteraction} from './user-interaction';

import * as GRASS from './images/towerDefense_tile024.png';
import * as PATH_UP_RH from './images/towerDefense_tile023.png';
import * as PATH_UP_LH from './images/towerDefense_tile025.png';
import * as PATH_LEFT_TURN_LOWER_BIG from './images/towerDefense_tile026.png';
import * as PATH_RIGHT_TURN_LOWER_BIG from './images/towerDefense_tile027.png';
import * as PATH_LEFT_TURN_LOWER_SMALL from './images/towerDefense_tile002.png';
import * as PATH_RIGHT_TURN_LOWER_SMALL from './images/towerDefense_tile299.png';

import * as PATH_SIDE_UPPER from './images/towerDefense_tile047.png';
import * as PATH_SIDE_LOWER from './images/towerDefense_tile001.png';

import * as PATH_LEFT_TURN_UPPER_BIG from './images/towerDefense_tile004.png';
import * as PATH_RIGHT_TURN_UPPER_BIG from './images/towerDefense_tile003.png';
import * as PATH_LEFT_TURN_UPPER_SMALL from './images/towerDefense_tile046.png';
import * as PATH_RIGHT_TURN_UPPER_SMALL from './images/towerDefense_tile048.png';

import * as towerBase from './images/towerDefense_tile181.png';
import * as towerTurret from './images/towerDefense_tile249.png';
import * as tankBase from './images/towerDefense_tile269.png';
import * as tankTurret from './images/towerDefense_tile292.png';

import * as ROCK from './images/towerDefense_tile136.png';
import * as BULLET from './images/towerDefense_tile272.png';

const progressDiv = document.getElementById('loading-progress');

app.loader.on('progress', () => {
    const progress = app.loader.progress;
    progressDiv.innerText = `${Math.floor(progress)}%`;
});

app.loader
    .add('ROCK',ROCK)
    .add('BULLET',BULLET)
    .add('GRASS', GRASS )
    .add('PATH_UP_RH',PATH_UP_RH)
    .add('PATH_UP_LH',PATH_UP_LH)
    .add('PATH_LEFT_TURN_LOWER_BIG',PATH_LEFT_TURN_LOWER_BIG)
    .add('PATH_RIGHT_TURN_LOWER_BIG',PATH_RIGHT_TURN_LOWER_BIG)
    .add('PATH_LEFT_TURN_LOWER_SMALL',PATH_LEFT_TURN_LOWER_SMALL)
    .add('PATH_RIGHT_TURN_LOWER_SMALL',PATH_RIGHT_TURN_LOWER_SMALL)
    .add('PATH_SIDE_UPPER',PATH_SIDE_UPPER)
    .add('PATH_SIDE_LOWER',PATH_SIDE_LOWER)
    .add('PATH_LEFT_TURN_UPPER_BIG',PATH_LEFT_TURN_UPPER_BIG)
    .add('PATH_RIGHT_TURN_UPPER_BIG',PATH_RIGHT_TURN_UPPER_BIG)
    .add('PATH_LEFT_TURN_UPPER_SMALL',PATH_LEFT_TURN_UPPER_SMALL)
    .add('PATH_RIGHT_TURN_UPPER_SMALL',PATH_RIGHT_TURN_UPPER_SMALL)
    .add('towerBase',towerBase)
    .add('towerTurret',towerTurret)
    .add('tankBase',tankBase)
    .add('tankTurret',tankTurret)
    .load(() => {
        userInteraction.start();
        Terrain.getInstance().start();
        Grid.getInstance().generateInitialLandscape();
        Engine.getInstance().start();

        const splash = document.getElementById('splash');
        splash.style.display = 'none';

    });

