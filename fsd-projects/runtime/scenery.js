// === SCENERY CREATION ===

/* Important Note:
    The background images will be drawn in order from top to bottom, so put the ones in the far background first, then work forward. Note that none of the background images can go in front of Hallebot.
*/

// TODO 1: Create more scenery instances
const scenery = {
  moon: {
    imageUrl: "images/backgrounds/moon.png",
    loopWidth: 0,
    instances: [{ x: 100, y: 175, width: 150, height: 150 }],
  },
  building: {
    imageUrl: "images/backgrounds/building.png",
    loopWidth: 1400,
    instances: [{ x: 400, width: 100, height: 300, speedX: -5 },
      {x: 800, width: 150, height: 250, speedX: -9},
      {x: 600, width: 450, height: 500, speedX: -3},
      {x: 800, width: 145, height: 800, speedX: 0}],
  },
  lamp: {
    imageUrl: "images/backgrounds/lamp.png",
    loopWidth: 1400,
    instances: [{ x: 700, width: 50, height: 150, speedX: -1 },
      { x: 1200, width: 50, height: 150, speedX: -1 },
      { x: 200, width: 50, height: 150, speedX: -1 }],
  },
};