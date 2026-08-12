import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/Addons.js";

export async function createMoon() {

    const loader = new GLTFLoader();

    const gltf = await loader.loadAsync(
        "/models/moon_small.glb"
    );
    const moon = gltf.scene;
    moon.scale.set(0.6, 0.6, 0.6);
    moon.position.set(-6, 4, -7);

    return moon;
}