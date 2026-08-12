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

  moon.position.set(-2.2, 2.3, -0.7);
  moon.scale.setScalar(0.04);

  return moon;
}