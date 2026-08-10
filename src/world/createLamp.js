import * as THREE from "three";

export function createLamp() {
  const lamp = new THREE.Group();
  lamp.name = "Lamp";

  const metalMaterial = new THREE.MeshStandardMaterial({
    color: 0x131313,
    roughness: 0.3,
    metalness: 0.8,
  });

  const base = new THREE.Mesh(
    new THREE.CylinderGeometry(0.42, 0.48, 0.1, 32),
    metalMaterial,
  );

  base.position.y = 2.34;

  const arm = new THREE.Mesh(
    new THREE.CylinderGeometry(0.06, 0.06, 1.8, 20),
    metalMaterial,
  );

  arm.position.set(0, 3.2, 0);
  arm.rotation.z = -0.25;

  const shade = new THREE.Mesh(
    new THREE.ConeGeometry(0.4, 0.55, 32, 1, true),
    metalMaterial,
  );

  shade.position.set(0.2, 4.08, 0);
  shade.rotation.z = -0.25;

  const light = new THREE.SpotLight(
    0xffc98a,
    55,
    10,
    Math.PI / 5,
    0.55,
    1.5,
  );

  light.position.set(0.2, 3.95, 0);
  light.target.position.set(0.8, 2.15, 0.3);

  light.castShadow = true;
  light.shadow.mapSize.set(1024, 1024);
  light.shadow.bias = -0.0005;

  lamp.add(base, arm, shade, light, light.target);

  lamp.position.set(-2.5, 0, -0.25);

  return lamp;
}