import { app } from './app';

class Engine {
    start() {
        document.body.appendChild(app.view);
        app.ticker.add(() => {
            console.log('tick');
        });
    }
}

const engine = new Engine();

export { engine };
