import * as THREE from "three";

export function createDesk() {
  const desk = new THREE.Group();
  desk.name = "Desk";

  const desktopMaterial = new THREE.MeshStandardMaterial({
    color: 0x24201d,
    roughness: 0.65,
    metalness: 0.05,
  });

  const metalMaterial = new THREE.MeshStandardMaterial({
    color: 0x111111,
    roughness: 0.35,
    metalness: 0.8,
  });

  const desktop = new THREE.Mesh(
    new THREE.BoxGeometry(6, 0.22, 2.4),
    desktopMaterial,
  );

  desktop.position.y = 2.2;
  desktop.castShadow = true;
  desktop.receiveShadow = true;

  const legGeometry = new THREE.BoxGeometry(0.18, 2.2, 0.18);

  const legPositions = [
    [-2.6, 1.1, -0.9],
    [2.6, 1.1, -0.9],
    [-2.6, 1.1, 0.9],
    [2.6, 1.1, 0.9],
  ];

  for (const position of legPositions) {
    const leg = new THREE.Mesh(legGeometry, metalMaterial);
    leg.position.set(...position);
    leg.castShadow = true;
    desk.add(leg);
  }

  desk.add(desktop);

  return desk;
}