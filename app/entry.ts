import './index.html';

import { engine } from './engine';
import { grid } from './collections/grid';
import { terrain } from './views/terrain';
import {userInteraction} from './user-interaction';

userInteraction.start();
terrain.start();
grid.generateInitialLandscape();
engine.start();
