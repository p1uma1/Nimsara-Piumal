import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/Addons.js";

export async function createKeyboard() {

  const loader = new GLTFLoader();

  const gltf = await loader.loadAsync(
    "/models/keyboard.glb"
  );
  const keyboard = gltf.scene;

  keyboard.position.set(-1, 2.5, 0.8);
  keyboard.scale.setScalar(7);
  return keyboard;
}