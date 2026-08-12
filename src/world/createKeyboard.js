import * as THREE from "three";

export function createKeyboard() {
  const keyboard = new THREE.Group();
  keyboard.name = "Keyboard";

  const bodyMaterial = new THREE.MeshStandardMaterial({
    color: 0x0a0a0a,
    roughness: 0.5,
    metalness: 0.3,
  });

  const keyMaterial = new THREE.MeshStandardMaterial({
    color: 0x1a1a1a,
    roughness: 0.75,
  });

  const body = new THREE.Mesh(
    new THREE.BoxGeometry(2.5, 0.12, 0.8),
    bodyMaterial,
  );

  body.castShadow = true;
  keyboard.add(body);

  const keyGeometry = new THREE.BoxGeometry(0.13, 0.07, 0.13);

  const rows = 4;
  const columns = 14;

  for (let row = 0; row < rows; row++) {
    for (let column = 0; column < columns; column++) {
      const key = new THREE.Mesh(keyGeometry, keyMaterial);

      key.position.set(
        -1.05 + column * 0.16,
        0.09,
        -0.24 + row * 0.16,
      );

      key.castShadow = true;
      keyboard.add(key);
    }
  }

  keyboard.position.set(-0.7, 2.38, 0.55);
  keyboard.rotation.x = -0.05;

  return keyboard;
}