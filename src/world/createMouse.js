import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/Addons.js";

export async function createMouse() {
  const loader = new GLTFLoader();

  const gltf = await loader.loadAsync(
    "/models/mouse.glb"
  );
  const mouse = gltf.scene;

  mouse.position.set(1.2, 2.3, 0.2);
  mouse.scale.setScalar(5);
  mouse.rotateY(-5.8)
  mouse.name = "Mouse";

  return mouse;
}