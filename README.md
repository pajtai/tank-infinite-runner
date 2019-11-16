# Tank Infinite Runner

## Game Play
You are driving a tank. It can move in all four directions. The landscape is scrolling down to make it appear that you are moving up. The scroll is initially slow and then speeds up. If you scroll off the screen you die. If an enemy scrolls off the screen without getting destroyed, you die. If your health runs out, you die.

The landscape has walls that you cannot cross. You have to either go around them or destroy them.

There are various enemies. These have to be destroyed before they scroll off.

Initially you start with just wall. Towers that shoot at you are added. Then airplanes etc.

## TODOS:
* [x] Scrolling landscape of tiles
* [x] Tank that can move all around (diagonal by holding multiple keys)
* [x] Tank can't exit screen
* [x] Tank dies if it scrolls off the bottom
* [x] Walls that tank cannot move around
* [x] More exact collisions (look at size of sprites in grid)
* [x] Tank turns in direction it's going
* [x] Tank can shoot (arrows to move w,a,s,d to shoot)
* [x] Tank can destroy walls
* [x] Restrict tank movement off the screen left, right, up - do not die
* [x] Points for survival + destroying walls
* [x] Game over text
* [x] Towers can be destroyed
* [x] Tower scrolls off and you die
* [x] Tower pointed at tank if tank is in range
* [x] Towers that shoot at tank
* [x] Increase difficulty with time
* [x] Sound
* [x] Tank can destroy towers
* [x] Loading screen
* [x] Display level numbers on terrain
* [x] High score mechanism
* [x] Continue after game over
* [x] Mobile, 2 thumbs one for direction one for shooting
* [x] Diagonal shooting
* [x] Towers can hit rocks and each other
* [ ] Better hit detection
* [ ] Tower rotates smoothly to tank
* [ ] Tower bullets should also hit rocks
* [ ] Tower bullets blocked by rock
* [ ] Social sharing scores
* [ ] Clouds
* [ ] Rocks take two shots and change shape after 1st
* [ ] Muzzle flash
* [ ] Rock explosion
* [ ] Tanks moves in direction it's pointing and there is a limit to how quickly it spins
* [ ] Tank move faster on path, slower on grass
* [ ] difficulty levels that increase with time (rock, rocks + towers)
* [ ] Health is displayed and you die if it runs out
* [ ] Power ups after destroying towers sometimes
* [ ] Other types of towers, e.g. rockets
* [ ] Airplanes
* [ ] Enemy tanks
* [ ] Enemy soldiers
* [ ] Land mines

## Notes
Items that require state are classes. The class is exported if needed or just the singleton if that makes sense. Functions that don't require state are in utility functions.
