import { loadModel } from "./loaders.js";

// Currently not added to the scene. Kept for later use.
export async function createTableMoon() {
  const moon = await loadModel("/models/table_moon.glb", { shadows: true });
  moon.position.set(1, 3, -2);
  moon.scale.setScalar(0.05);
  return moon;
}
