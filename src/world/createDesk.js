import * as THREE from "three";
import { textureLoader } from "./loaders.js";

export function createDesk() {
  const desk = new THREE.Group();
  desk.name = "WizardDesk";
  // Shift forward so the back edge sits cleanly against the wall at z = -0.22
  desk.position.z = 1.48;

  const woodTexture = textureLoader.load("/textures/desk.jpg");
  woodTexture.colorSpace = THREE.SRGBColorSpace;

  const desktopMaterial = new THREE.MeshStandardMaterial({
    map: woodTexture,
    color: 0x8b5a36,
    roughness: 0.72,
    metalness: 0.06,
  });

  const brassMaterial = new THREE.MeshStandardMaterial({
    color: 0xb8892e,
    roughness: 0.35,
    metalness: 0.82,
  });

  const darkOakLegMaterial = new THREE.MeshStandardMaterial({
    color: 0x241409,
    roughness: 0.65,
    metalness: 0.12,
  });

  const desktop = new THREE.Mesh(
    new THREE.BoxGeometry(6, 0.22, 3.4),
    desktopMaterial
  );
  desktop.position.y = 2.2;
  desktop.castShadow = true;
  desktop.receiveShadow = true;
  desk.add(desktop);

  // Brass trim strip around the front edge of the mahogany desk
  const frontTrim = new THREE.Mesh(
    new THREE.BoxGeometry(6.04, 0.04, 0.04),
    brassMaterial
  );
  frontTrim.position.set(0, 2.2, 1.71);
  desk.add(frontTrim);

  const legGeometry = new THREE.BoxGeometry(0.22, 2.2, 0.22);
  const footGeometry = new THREE.CylinderGeometry(0.16, 0.19, 0.14, 16);
  const legPositions = [
    [-2.6, 1.1, -0.9],
    [2.6, 1.1, -0.9],
    [-2.6, 1.1, 0.9],
    [2.6, 1.1, 0.9],
  ];

  for (const position of legPositions) {
    const leg = new THREE.Mesh(legGeometry, darkOakLegMaterial);
    leg.position.set(...position);
    leg.castShadow = true;
    leg.receiveShadow = true;
    desk.add(leg);

    const brassFoot = new THREE.Mesh(footGeometry, brassMaterial);
    brassFoot.position.set(position[0], 0.07, position[2]);
    desk.add(brassFoot);
  }

  return desk;
}
