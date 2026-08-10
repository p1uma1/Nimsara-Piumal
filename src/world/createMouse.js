import * as THREE from "three";

export function createMouse() {
  const geometry = new THREE.SphereGeometry(
    0.25,
    32,
    16,
    0,
    Math.PI * 2,
    0,
    Math.PI / 2,
  );

  geometry.scale(0.75, 0.45, 1.15);

  const material = new THREE.MeshStandardMaterial({
    color: 0x111111,
    roughness: 0.35,
    metalness: 0.25,
  });

  const mouse = new THREE.Mesh(geometry, material);
  mouse.name = "Mouse";

  mouse.position.set(1.45, 2.36, 0.55);
  mouse.rotation.x = Math.PI;
  mouse.castShadow = true;

  return mouse;
}