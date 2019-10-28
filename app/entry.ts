import './index.html';

import { engine } from './engine';
import { grid } from './collections/grid';
import { terrain } from './views/terrain';

terrain.start();
grid.generateInitialLandscape();
engine.start();
