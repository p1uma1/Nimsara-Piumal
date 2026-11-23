import * as THREE from "three";

export function createLights(scene) {
  // Warm interior key light from the upper ceiling of the study (casts shadows)
  const studyKeyLight = new THREE.DirectionalLight(0xffdfa8, 0.55);
  studyKeyLight.position.set(-2.5, 6.4, 4.2);
  studyKeyLight.target.position.set(-0.9, 2.8, -0.2);
  studyKeyLight.castShadow = true;
  studyKeyLight.shadow.mapSize.set(1024, 1024);
  Object.assign(studyKeyLight.shadow.camera, {
    left: -7,
    right: 7,
    top: 7,
    bottom: -7,
  });

  // Focused gallery spotlight illuminating the framed Daily Prophet on the wall
  const pictureLight = new THREE.SpotLight(
    0xffe0a3,
    38,
    12,
    Math.PI / 4.2,
    0.5,
    1.3
  );
  pictureLight.position.set(-0.9, 5.2, 2.4);
  pictureLight.target.position.set(-0.9, 3.55, -0.15);
  pictureLight.castShadow = true;

  // Warm ambient fill for the enclosed Hogwarts study
  const ambientFill = new THREE.HemisphereLight(0xd9b37c, 0x1c1108, 0.52);

  scene.add(
    studyKeyLight,
    studyKeyLight.target,
    pictureLight,
    pictureLight.target,
    ambientFill
  );

  return { studyKeyLight, pictureLight, ambientFill };
}
