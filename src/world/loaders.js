import * as THREE from "three";

// One manager for every asset loaded during start-up, so the loading screen can show real progress.
export const loadingManager = new THREE.LoadingManager();

export const textureLoader = new THREE.TextureLoader(loadingManager);
