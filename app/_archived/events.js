import EventsEmitter from 'eev';

const events = new EventsEmitter();

const EVENT = {
  DESTROYED: 'destroyed',
  GAME_OVER: 'game-over',
  HIGHLIGHT: 'highlight',
  HIGHLIGHT_OFF: 'highlight-off',
  MOUSEDOWN: 'mousedown',
  TICK: 'tick',
  TOWER_ADDED: 'tower-added',
  TOWER_REQUEST: 'tower-request'
};

export { events, EVENT };
