import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";

export async function createMonitor() {
  const loader = new GLTFLoader();

  const gltf = await loader.loadAsync(
    "/models/office_monitor__workstation_monitor.glb"
  );

  const monitor = gltf.scene;
  monitor.name = "Monitor";

  monitor.position.set(0, 1.9, -0.48);
  monitor.scale.setScalar(0.00380);
  monitor.scale.set(0.00380,0.00380,0.00380)
  monitor.rotateY(-Math.PI / 2);

  monitor.traverse((child) => {
    if (child.isMesh) {
      child.castShadow = true;
      child.receiveShadow = true;
    }
  });

  const screen = new THREE.Mesh(
    new THREE.PlaneGeometry(810, 413.26),
    new THREE.MeshBasicMaterial({
      color: 0x000000,
      side: THREE.DoubleSide,
      // wireframe: true,
    })
  );

  screen.name = "screen";

  // Start near the center
  screen.position.set(102, 283, -25);
 
  screen.rotation.y = Math.PI / 2;

  monitor.add(screen);

  return monitor;
}