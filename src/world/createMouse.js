import * as THREE from "three";

// Replaces the PC mouse with a brass inkwell, a tall feather quill, and a
// glowing wax candle in a brass holder on the right side of the desk.

export async function createMouse() {
  const group = new THREE.Group();
  group.name = "QuillInkwellAndCandle";
  // Desk top surface is at y = 2.31
  group.position.set(0.55, 2.31, 0.55);

  const brassMat = new THREE.MeshStandardMaterial({
    color: 0xc89b3c,
    roughness: 0.3,
    metalness: 0.85,
  });

  const darkGlassMat = new THREE.MeshStandardMaterial({
    color: 0x0d1520,
    roughness: 0.15,
    metalness: 0.25,
  });

  // Inkwell bottle + brass base & collar
  const inkwellBase = new THREE.Mesh(
    new THREE.CylinderGeometry(0.085, 0.105, 0.025, 24),
    brassMat
  );
  inkwellBase.position.y = 0.012;
  inkwellBase.castShadow = true;
  group.add(inkwellBase);

  const bottle = new THREE.Mesh(
    new THREE.CylinderGeometry(0.06, 0.078, 0.095, 20),
    darkGlassMat
  );
  bottle.position.y = 0.068;
  bottle.castShadow = true;
  group.add(bottle);

  const collar = new THREE.Mesh(
    new THREE.CylinderGeometry(0.035, 0.042, 0.028, 20),
    brassMat
  );
  collar.position.y = 0.125;
  group.add(collar);

  // Feather quill leaning out of the inkwell
  const quillPivot = new THREE.Group();
  quillPivot.position.set(0, 0.12, 0);
  quillPivot.rotation.z = -0.38;
  quillPivot.rotation.x = 0.18;
  group.add(quillPivot);

  const stem = new THREE.Mesh(
    new THREE.CylinderGeometry(0.004, 0.008, 0.46, 10),
    new THREE.MeshStandardMaterial({ color: 0xf5ebd6, roughness: 0.5 })
  );
  stem.position.y = 0.2;
  quillPivot.add(stem);

  // Sculpted feather vane
  const featherShape = new THREE.Shape();
  featherShape.moveTo(0, 0.08);
  featherShape.quadraticCurveTo(0.065, 0.22, 0.042, 0.38);
  featherShape.quadraticCurveTo(0.015, 0.45, 0, 0.48);
  featherShape.quadraticCurveTo(-0.045, 0.36, -0.028, 0.18);
  featherShape.closePath();

  const feather = new THREE.Mesh(
    new THREE.ShapeGeometry(featherShape),
    new THREE.MeshStandardMaterial({
      color: 0xf7eedc,
      emissive: 0x3b2c1a,
      emissiveIntensity: 0.3,
      roughness: 0.65,
      side: THREE.DoubleSide,
    })
  );
  feather.castShadow = true;
  quillPivot.add(feather);

  // Dripping wax candle on a brass saucer beside the inkwell
  const candleGroup = new THREE.Group();
  candleGroup.position.set(0.32, 0, -0.22);
  group.add(candleGroup);

  const saucer = new THREE.Mesh(
    new THREE.CylinderGeometry(0.11, 0.09, 0.02, 24),
    brassMat
  );
  saucer.position.y = 0.01;
  saucer.castShadow = true;
  candleGroup.add(saucer);

  const waxMat = new THREE.MeshStandardMaterial({
    color: 0xf2e3c2,
    emissive: 0xffb85c,
    emissiveIntensity: 0.22,
    roughness: 0.7,
  });
  const candleBody = new THREE.Mesh(
    new THREE.CylinderGeometry(0.044, 0.05, 0.28, 20),
    waxMat
  );
  candleBody.position.y = 0.15;
  candleBody.castShadow = true;
  candleGroup.add(candleBody);

  const flame = new THREE.Mesh(
    new THREE.ConeGeometry(0.018, 0.058, 14),
    new THREE.MeshBasicMaterial({ color: 0xffdd78 })
  );
  flame.position.y = 0.32;
  candleGroup.add(flame);

  const candleLight = new THREE.PointLight(0xffb454, 1.1, 2.8, 2);
  candleLight.position.set(0, 0.35, 0);
  candleGroup.add(candleLight);

  return group;
}
