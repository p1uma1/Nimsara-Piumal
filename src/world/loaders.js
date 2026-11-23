import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { MeshoptDecoder } from "three/addons/libs/meshopt_decoder.module.js";

// One manager for every asset loaded during start-up, so the loading screen can show real progress.
export const loadingManager = new THREE.LoadingManager();

// Supports meshopt-compressed models (e.g. `gltf-transform optimize in.glb out.glb --compress meshopt`).
export const gltfLoader = new GLTFLoader(loadingManager).setMeshoptDecoder(MeshoptDecoder);

export const textureLoader = new THREE.TextureLoader(loadingManager);

export async function loadModel(url, { shadows = false } = {}) {
  const gltf = await gltfLoader.loadAsync(url);
  const model = gltf.scene;

  if (shadows) {
    model.traverse((child) => {
      if (child.isMesh) {
        child.castShadow = true;
        child.receiveShadow = true;
      }
    });
  }

  return model;
}
