import * as THREE from "three";

export function createMonitor() {
  const monitor = new THREE.Group();
  monitor.name = "Monitor";

  const frameMaterial = new THREE.MeshStandardMaterial({
    color: 0x000000,
    roughness: 0.35,
    metalness: 0.55,
  });

  const screenMaterial = new THREE.MeshStandardMaterial({
    color: 0x07111a,
    emissive: 0x0b2940,
    emissiveIntensity: 2,
    metalness: 0.8,
    roughness: 0,
  });

  const frame = new THREE.Mesh(
    new THREE.BoxGeometry(3.9, 2.15, 0.18),
    frameMaterial,
  );

  frame.position.y = 4.15;
  frame.castShadow = true;

  const screen = new THREE.Mesh(
    new THREE.PlaneGeometry(3.62, 1.87),
    screenMaterial,
  );
  screen.name = "screen"
  screen.position.set(0, 4.15, 0.1);

  const stand = new THREE.Mesh(
    new THREE.BoxGeometry(0.18, 0.9, 0.18),
    frameMaterial,
  );

  stand.position.y = 2.85;
  stand.castShadow = true;

  const base = new THREE.Mesh(
    new THREE.BoxGeometry(1.2, 0.09, 0.6),
    frameMaterial,
  );

  base.position.y = 2.34;
  base.castShadow = true;

  monitor.add(frame, screen, stand, base);

  monitor.position.z = -0.45;

  return monitor;
}