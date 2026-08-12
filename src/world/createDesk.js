import * as THREE from "three";

export function createDesk() {
  const desk = new THREE.Group();
  desk.name = "Desk";

  const textureLoader = new THREE.TextureLoader();

  const deskTexture = textureLoader.load("/textures/desk.jpeg");

  // Important for normal color textures
  deskTexture.colorSpace = THREE.SRGBColorSpace;

  const desktopMaterial = new THREE.MeshStandardMaterial({
    map: deskTexture,

    // Slightly rough wood reflects moonlight softly
    roughness: 0.75,
    metalness: 0,
  });

  const metalMaterial = new THREE.MeshStandardMaterial({
    color: 0x111111,
    roughness: 0.4,
    metalness: 0.7,
  });

  const desktop = new THREE.Mesh(
    new THREE.BoxGeometry(6, 0.22, 2.4),
    desktopMaterial
  );

  desktop.position.y = 2.2;

  desktop.castShadow = true;
  desktop.receiveShadow = true;

  const legGeometry = new THREE.BoxGeometry(
    0.18,
    2.2,
    0.18
  );

  const legPositions = [
    [-2.6, 1.1, -0.9],
    [2.6, 1.1, -0.9],
    [-2.6, 1.1, 0.9],
    [2.6, 1.1, 0.9],
  ];

  for (const position of legPositions) {
    const leg = new THREE.Mesh(
      legGeometry,
      metalMaterial
    );

    leg.position.set(...position);

    leg.castShadow = true;
    leg.receiveShadow = true;

    desk.add(leg);
  }

  desk.add(desktop);

  return desk;
}