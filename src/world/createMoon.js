import { loadModel } from "./loaders.js";

export async function createMoon() {
  const moon = await loadModel("/models/moon_small.glb");
  moon.name = "Moon";
  moon.scale.setScalar(0.6);
  moon.position.set(-6, 4, -7);
  return moon;
}
