import { Sprite } from 'pixi.js';
import _find from 'lodash.find';

import { pieces } from './models/pieces';

const createSprite = (image, x = 0, y = 0) => {
  const sprite = new Sprite.from(image);
  sprite.x = x;
  sprite.y = y;
  sprite.anchor.set(0.5, 0.5);
  return sprite;
};

const getDistanceBetweenPoints = (point1, point2) => {
  return Math.sqrt(
    Math.pow(point1.x - point2.x, 2) + Math.pow(point1.y - point2.y, 2)
  );
};

const getDistanceBetweenCells = (cell1, cell2) => {
  return Math.sqrt(
    Math.pow(cell1.column - cell2.column, 2) +
      Math.pow(cell1.row - cell2.row, 2)
  );
};

const getClosestCell = (cell, cells) => {
  const closestCell = {
    cell: null,
    distance: Infinity
  };
  cells.forEach(testCell => {
    if (!closestCell.cell) {
      closestCell.cell = testCell;
      closestCell.distance = getDistanceBetweenCells(cell, testCell);
    } else {
      const testDistance = getDistanceBetweenCells(testCell, cell);
      if (testDistance < closestCell.distance) {
        closestCell.cell = testCell;
        closestCell.distance = testDistance;
      }
    }
  });
  return closestCell.cell;
};

// TODO: what? name this better and check math / assumptions
const getDistanceApart = (container1, container2) => {
  const dx =
    container1.x + container1.width / 2 - (container2.x + container2.width / 2);
  const dy =
    container1.y +
    container1.height / 2 -
    (container2.y + container2.height / 2);

  return Math.sqrt(dx * dx + dy * dy);
};

const getClosestEnemy = piece => {
  const enemies = pieces.enemiesOf(piece);
  let closestEnemy = { enemy: null, distance: Infinity };
  enemies.forEach(enemy => {
    const distance = getDistanceApart(piece.hitRectangle, enemy.hitRectangle);
    if (distance < closestEnemy.distance) {
      closestEnemy = { enemy, distance };
    }
  });
  return closestEnemy.enemy;
};

const moveContainer = (container, vx, vy, deltaTime) => {
  container.x = container.x + (vx * deltaTime) / 1000;
  container.y = container.y + (vy * deltaTime) / 1000;
};

const pointHitsCircle = (point, circle) => {
  const distance = Math.sqrt(
    Math.pow(point.x - circle.x, 2) + Math.pow(point.y - circle.y, 2)
  );

  return circle.radius >= distance;
};

// Rectangle is center anchored
const pointHitsRectangle = (point, rectangle) => {
  return (
    point.x >= rectangle.x &&
    point.x <= rectangle.x + rectangle.width &&
    point.y >= rectangle.y &&
    point.y <= rectangle.y + rectangle.height
  );
};

const rectangleHitsRectangle = (rectangle1, rectangle2) => {
  const l1 = {
    x: rectangle1.x,
    y: rectangle1.y
  };
  const l2 = {
    x: rectangle2.x,
    y: rectangle2.y
  };

  const r1 = {
    x: rectangle1.x + rectangle1.width,
    y: rectangle1.y + rectangle1.height
  };

  const r2 = {
    x: rectangle2.x + rectangle2.width,
    y: rectangle2.y + rectangle2.height
  };

  // If one rectangle is on left side of other
  if (l1.x > r2.x || l2.x > r1.x) {
    return false;
  }

  // If one rectangle is above other
  if (r1.y < l2.y || r2.y < l1.y) {
    return false;
  }

  return true;
};

const pointHitsRectangles = (point, rectangles) => {
  return _find(rectangles, rectangle => pointHitsRectangle(point, rectangle));
};

const rectangleHitsRectangles = (rectangle1, rectangles) => {
  return _find(rectangles, rectangle2 =>
    rectangleHitsRectangle(rectangle1, rectangle2)
  );
};

export const popTo = isFront => items => item => {
  const copy = items.concat();
  const ret = copy.splice(copy.indexOf(item), 1);

  return isFront ? copy.concat(ret) : ret.concat(copy);
};

const popToFront = popTo(true);
const popToBack = popTo(false);

// min and max included
function randomIntFromInterval(min, max) {
  return Math.floor(Math.random() * (max - min + 1) + min);
}

export {
  createSprite,
  getClosestCell,
  getClosestEnemy,
  getDistanceApart,
  getDistanceBetweenCells,
  getDistanceBetweenPoints,
  moveContainer,
  pointHitsCircle,
  pointHitsRectangle,
  pointHitsRectangles,
  popToFront,
  popToBack,
  randomIntFromInterval,
  rectangleHitsRectangle,
  rectangleHitsRectangles
};
