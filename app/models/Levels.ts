class Level {
    public readonly ROCK: number;
    public readonly TOWER: number;
    public readonly SOLDIER: number;
    public readonly TANK: number;
    public readonly AIRPLANE: number;
    public readonly miles: number;

    constructor(ROCK = 0, TOWER = 0, SOLDIER = 0, TANK = 0, AIRPLANE = 0, miles = 0.05) {
        this.miles = miles;
        this.ROCK = ROCK;
        this.TOWER = TOWER;
        this.SOLDIER = SOLDIER;
        this.TANK = TANK;
        this.AIRPLANE = AIRPLANE;
    }
}

class Levels {
    static levels:Level[] = [
        new Level(0.2),
        new Level(0.2, 0.1),
        new Level(0.2, 0.1, 0.1),
        new Level(0.2, 0.1, 0.1, 0.1),
        new Level(0.2, 0.1, 0.1, 0.1, 0.1)
    ];

    getLevel(level: number) {
        return Levels.levels[level];
    }

    getLevelFromMiles(miles: number) {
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
