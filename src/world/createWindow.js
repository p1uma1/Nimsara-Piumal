import * as THREE from "three";

export function createWindow() {
  const windowGroup = new THREE.Group();
  windowGroup.name = "Window";

  const frameMaterial = new THREE.MeshStandardMaterial({
    color: 0x090909,
    roughness: 0.35,
    metalness: 0.6,
  });

  const glassMaterial = new THREE.MeshStandardMaterial({
    color: 0x142331,
    emissive: 0x06101a,
    emissiveIntensity: 0.8,
    roughness: 0.1,
    metalness: 0.15,
  });

  const glass = new THREE.Mesh(
    new THREE.PlaneGeometry(2.6, 2.6),
    glassMaterial,
  );

  const horizontalFrame = new THREE.Mesh(
    new THREE.BoxGeometry(2.8, 0.08, 0.08),
    frameMaterial,
  );

  const verticalFrame = new THREE.Mesh(
    new THREE.BoxGeometry(0.08, 2.8, 0.08),
    frameMaterial,
  );

  const outerHorizontalGeometry = new THREE.BoxGeometry(2.9, 0.12, 0.12);
  const outerVerticalGeometry = new THREE.BoxGeometry(0.12, 2.9, 0.12);

  const top = new THREE.Mesh(outerHorizontalGeometry, frameMaterial);
  const bottom = new THREE.Mesh(outerHorizontalGeometry, frameMaterial);
  const left = new THREE.Mesh(outerVerticalGeometry, frameMaterial);
  const right = new THREE.Mesh(outerVerticalGeometry, frameMaterial);

  top.position.y = 1.4;
  bottom.position.y = -1.4;
  left.position.x = -1.4;
  right.position.x = 1.4;

  windowGroup.add(
    glass,
    horizontalFrame,
    verticalFrame,
    top,
    bottom,
    left,
    right,
  );

  windowGroup.position.set(3.8, 4.4, -3.92);

  return windowGroup;
}