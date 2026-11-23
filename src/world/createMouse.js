import { loadModel } from "./loaders.js";

export async function createMouse() {
  const mouse = await loadModel("/models/mouse.glb");
  mouse.name = "Mouse";
  mouse.position.set(1.2, 2.3, 0.2);
  mouse.scale.setScalar(5);
  mouse.rotateY(-5.8);
  return mouse;
}
