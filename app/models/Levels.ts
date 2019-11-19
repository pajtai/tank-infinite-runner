interface Level {
    miles: number,
    scrollSpeed: number,
    fireRateTower: number,
    probabilityRock: number,
    probabilityRocket: number,
    probabilityTower: number,
    probabilitySoldier: number,
    probabilityTank: number,
    probabilityAirplane: number,
    rangeRocket: number,
    rangeTower: number,
    rangeTank: number,
    healthTower: number,
    damageBullet: number
}

function createLevel(config: any): Level {
    let setting: Level = {
        miles: 0.25,
        scrollSpeed: 0.5,
        fireRateTower: 0.1,
        probabilityRock: 0,
        probabilityRocket: 0,
        probabilityTower: 0,
        probabilitySoldier: 0,
        probabilityTank: 0,
        probabilityAirplane: 0,
        rangeRocket: 64 * 5,
        rangeTower: 64 * 4,
        rangeTank: 64 * 5,
        healthTower: 100,
        damageBullet: 25
    };

    return Object.assign(setting, config);
}


class Levels {
    static levels:Level[] = [
        createLevel({
            probabilityRock: 0.1,
            probabilityRocket: 0.01,
            probabilityTower: 0.5
        }),
        createLevel({
            probabilityRock: 0.1,
            probabilityTower: 0.5,
            probabilityRocket: 0.02,
            rangeTower: 64 * 5
        }),
        createLevel({
            probabilityRock: 0.1,
            probabilityTower: 0.5,
            probabilityRocket: 0.03,
            rangeTower: 64 * 6
        }),
        createLevel({
            probabilityRock: 0.1,
            probabilityRocket: 0.04,
            probabilityTower: 0.5,
            rangeTower: 64 * 6,
            rangeTank: 64 * 4
        }),
        createLevel({
            probabilityRock: 0.1,
            probabilityRocket: 0.05,
            probabilityTower: 0.5,
            rangeTower: 64 * 6,
            rangeTank: 64 * 3
        }),
        createLevel({
            probabilityRock: 0.1,
            probabilityRocket: 0.06,
            probabilityTower: 0.5,
            rangeTower: 64 * 6,
            rangeTank: 64 * 3
        })
    ];

    static getLevel(level: number) {
        return Levels.levels[level - 1];
    }

    static getLevelNumberFromMiles(miles: number) {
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

export {Levels, Level};
