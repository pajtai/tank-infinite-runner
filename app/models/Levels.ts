class Level {
    public readonly ROCK: number;
    public readonly TOWER: number;
    public readonly SOLDIER: number;
    public readonly TANK: number;
    public readonly AIRPLANE: number;
    public readonly scrollSpeed: number;
    public readonly miles: number;

    constructor(ROCK = 0, TOWER = 0, SOLDIER = 0, TANK = 0, AIRPLANE = 0, miles = 0.05, scrollSpeed = 0.5) {
        this.miles = miles;
        // TODO: hook up scroll speed
        this.scrollSpeed = scrollSpeed;
        this.ROCK = ROCK;
        this.TOWER = TOWER;
        this.SOLDIER = SOLDIER;
        this.TANK = TANK;
        this.AIRPLANE = AIRPLANE;
    }
}

class Levels {
    static levels:Level[] = [
        new Level(0.1, 0.5),
        new Level(0.2, 0.5),
        new Level(0.2, 0.1, 0.1),
        new Level(0.2, 0.1, 0.1, 0.1),
        new Level(1, 0.1, 0.1, 0.1, 0.1)
    ];

    static getLevel(level: number) {
        return Levels.levels[level - 1];
    }

    static getLevelFromMiles(miles: number) {
        let totalMiles = 0;
        let currentLevel = 0;
        Levels.levels.some((level, levelNumber) => {
            totalMiles += level.miles;
            currentLevel = levelNumber + 1;
            if (miles < totalMiles) {
                return true;
            }
        });
        return currentLevel;
    }
}

export {Levels};
