import { Container } from 'pixi.js';
import { grid } from '../models/grid';
import { createSprite } from '../utils';
import towerImg from '../images/towerDefense_tile181.png';
import { EVENT } from '../events';

const createTower = (context, column, row) => {
  context._boundingContainer = new Container();
  context._boundingContainer.x = grid.getX(column);
  context._boundingContainer.y = grid.getY(row);
  context._hitContainer = createSprite(towerImg);
  context._hitContainer.interactive = true;
  context.mousedown = context.mousedown.bind(context);
  context._hitContainer.on(EVENT.MOUSEDOWN, context.mousedown);
  context._boundingContainer.addChild(context._hitContainer);
};

export { createTower };
