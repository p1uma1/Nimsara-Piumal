import { loadModel } from "./loaders.js";

export async function createKeyboard() {
  const keyboard = await loadModel("/models/keyboard.glb");
  keyboard.name = "Keyboard";
  keyboard.position.set(-1, 2.5, 0.8);
  keyboard.scale.setScalar(7);
  return keyboard;
}
