import './index.html';

import { engine } from './engine';
import { grid } from './collections/grid';
import { terrain } from './views/terrain';
import {userInteraction} from './user-interaction';

Promise.all([
    import('./sounds/270343__littlerobotsoundfactory__shoot-01.wav'),
    import('./images/towerDefense_tile181.png'),
    import('./images/towerDefense_tile249.png'),
    import('./images/towerDefense_tile136.png'),
    import('./images/towerDefense_tile269.png'),
    import('./images/towerDefense_tile292.png'),
    import('./images/towerDefense_tile272.png'),
    import('./images/towerDefense_tile023.png'),
    import('./images/towerDefense_tile024.png'),
    import('./images/towerDefense_tile025.png'),
    import('./images/towerDefense_tile026.png'),
    import('./images/towerDefense_tile027.png'),
    import('./images/towerDefense_tile002.png'),
    import('./images/towerDefense_tile299.png'),
    import('./images/towerDefense_tile047.png'),
    import('./images/towerDefense_tile001.png'),
    import('./images/towerDefense_tile004.png'),
    import('./images/towerDefense_tile003.png'),
    import('./images/towerDefense_tile046.png'),
    import('./images/towerDefense_tile048.png')
]).then(function() {
    userInteraction.start();
    terrain.start();
    grid.generateInitialLandscape();
    engine.start();
});



