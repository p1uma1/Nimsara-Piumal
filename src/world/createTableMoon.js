import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/Addons.js";

export async function createTableMoon() {
  const loader = new GLTFLoader();

  const gltf = await loader.loadAsync(
    "/models/table_moon.glb"
  );
  const moon = gltf.scene;

    moon.traverse((child) => {
    if (child.isMesh) {
      child.castShadow = true;
      child.receiveShadow = true;
    }
  });

  moon.position.set(1, 3, -2);
  moon.scale.setScalar(0.05);

  return moon;
}