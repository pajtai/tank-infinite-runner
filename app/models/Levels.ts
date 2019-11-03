interface score {
    ROCK: number,
    TOWER: number,
    miles: number
}

class Levels {
    static levels:score[] = [
        {
            ROCK: 0.2,
            TOWER: 0,
            miles: 0.05
        },
        {
            ROCK: 0.2,
            TOWER: 0.1,
            miles: 0.05
        },
        {
            ROCK: 0.2,
            TOWER: 0.1,
            miles: 0.05
        }
    ];

    getLevel(level: number) {
        return Levels.levels[level];
    }

    getLevelFromMiles(miles: number) {
        let totalMiles = 0;
        let currentLevel = 0;
        Levels.levels.some((level, levelNumber) => {
            totalMiles += level.miles;
            currentLevel = levelNumber;
            if (miles < totalMiles) {
                return true;
            }
        });
        return currentLevel;
    }
}

export {Levels};
