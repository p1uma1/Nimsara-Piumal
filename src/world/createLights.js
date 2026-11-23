import * as THREE from "three";

export function createLights(scene) {
  // Main moonlight (casts the scene's shadows)
  const moonLight = new THREE.DirectionalLight(0xffe4a3, 0.1);
  moonLight.position.set(-3, 8, -4);
  moonLight.target.position.set(0, 0, 0);
  moonLight.castShadow = true;
  moonLight.shadow.mapSize.set(1024, 1024);
  Object.assign(moonLight.shadow.camera, { left: -8, right: 8, top: 8, bottom: -8 });

  // Narrow cool spotlight washing the back of the room
  const sunLight = new THREE.SpotLight(
    0xa8c7ff,
    50, // intensity
    30, // max distance
    Math.PI / 12, // narrow cone
    0.3, // soft edge
    1.5 // decay
  );
  sunLight.position.set(2, 7, -3);
  sunLight.target.position.set(-4, 5, -7);
  sunLight.castShadow = true;

  // Soft blue fill
  const moonFill = new THREE.HemisphereLight(0x7896c8, 0x090909, 0.25);

  scene.add(moonLight, moonLight.target, sunLight, sunLight.target, moonFill);

  return { moonLight, sunLight, moonFill };
}
