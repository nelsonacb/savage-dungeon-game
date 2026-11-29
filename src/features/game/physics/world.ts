import Matter from 'matter-js';

export const createPhysicsWorld = () => {
  const engine = Matter.Engine.create({
    gravity: { x: 0, y: 0 }, // Top-down view: sin gravedad
  });
  const world = engine.world;
  return { engine, world };
};
