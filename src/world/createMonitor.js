import * as THREE from "three";

// Framed magical newspaper / portrait hanging on the study wall (z = -0.22).
// Keeps the exact same world position & 0.0038 scale for the `screen` child mesh
// so the CSS3D Daily Prophet UI (810 x 413.26 px) and camera stages work seamlessly.

const SCREEN_SCALE = 0.0038;

function createVelvetMatTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext("2d");

  const grad = ctx.createRadialGradient(256, 256, 80, 256, 256, 360);
  grad.addColorStop(0, "#4a1215");
  grad.addColorStop(1, "#220708");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 512);

  // Subtle gold inner fillet line
  ctx.strokeStyle = "#c89b3c";
  ctx.lineWidth = 6;
  ctx.strokeRect(20, 20, 472, 472);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export async function createMonitor() {
  const group = new THREE.Group();
  group.name = "WallFramedNewspaper";

  // Same root transform so `screen` lands at (-0.905, 3.575, -0.112) just in front of the wall at z = -0.22
  group.position.set(-1, 2.5, -0.5);
  group.scale.setScalar(SCREEN_SCALE);
  group.rotateY(-Math.PI / 2);

  const screen = new THREE.Mesh(
    new THREE.PlaneGeometry(810, 413.26),
    new THREE.MeshBasicMaterial({ color: 0x120d08, side: THREE.DoubleSide })
  );
  screen.name = "screen";
  screen.position.set(102, 283, -25);
  screen.rotation.y = Math.PI / 2;
  group.add(screen);

  // Convert meters to local scaled units
  const u = (meters) => meters / SCREEN_SCALE;

  const frame = new THREE.Group();
  frame.position.copy(screen.position);
  frame.rotation.copy(screen.rotation);
  group.add(frame);

  const darkMahoganyMat = new THREE.MeshStandardMaterial({
    color: 0x241208,
    roughness: 0.48,
    metalness: 0.15,
  });

  const ornateGoldMat = new THREE.MeshStandardMaterial({
    color: 0xc99a38,
    roughness: 0.28,
    metalness: 0.86,
    emissive: 0x382506,
    emissiveIntensity: 0.22,
  });

  const velvetBackingMat = new THREE.MeshStandardMaterial({
    map: createVelvetMatTexture(),
    roughness: 0.85,
    metalness: 0.05,
  });

  // Crimson velvet matting board flush against the wall behind the newspaper
  const matBoard = new THREE.Mesh(
    new THREE.BoxGeometry(880, 480, u(0.025)),
    velvetBackingMat
  );
  matBoard.position.z = -u(0.018);
  matBoard.castShadow = true;
  matBoard.receiveShadow = true;
  frame.add(matBoard);

  // Inner gold fillet border around the newspaper
  const filletT = 10;
  const filletDepth = u(0.035);
  const topFillet = new THREE.Mesh(
    new THREE.BoxGeometry(830, filletT, filletDepth),
    ornateGoldMat
  );
  topFillet.position.set(0, 206.63 + filletT / 2, -u(0.008));

  const bottomFillet = topFillet.clone();
  bottomFillet.position.y = -206.63 - filletT / 2;

  const leftFillet = new THREE.Mesh(
    new THREE.BoxGeometry(filletT, 433.26, filletDepth),
    ornateGoldMat
  );
  leftFillet.position.set(-405 - filletT / 2, 0, -u(0.008));

  const rightFillet = leftFillet.clone();
  rightFillet.position.x = 405 + filletT / 2;

  frame.add(topFillet, bottomFillet, leftFillet, rightFillet);

  // Heavy carved mahogany outer picture frame moldings mounted on the wall
  const outerW = 940;
  const outerH = 540;
  const barThick = 34;
  const barDepth = u(0.085);

  const topFrame = new THREE.Mesh(
    new THREE.BoxGeometry(outerW, barThick, barDepth),
    darkMahoganyMat
  );
  topFrame.position.set(0, (outerH - barThick) / 2, -u(0.03));
  topFrame.castShadow = true;

  const bottomFrame = topFrame.clone();
  bottomFrame.position.y = -(outerH - barThick) / 2;
  bottomFrame.castShadow = true;

  const leftFrame = new THREE.Mesh(
    new THREE.BoxGeometry(barThick, outerH - barThick * 2, barDepth),
    darkMahoganyMat
  );
  leftFrame.position.set(-(outerW - barThick) / 2, 0, -u(0.03));
  leftFrame.castShadow = true;

  const rightFrame = leftFrame.clone();
  rightFrame.position.x = (outerW - barThick) / 2;
  rightFrame.castShadow = true;

  frame.add(topFrame, bottomFrame, leftFrame, rightFrame);

  // Outer gold molding trim & corner medallions on the picture frame
  const goldTrimT = 9;
  const goldTrimDepth = u(0.095);
  const topGold = new THREE.Mesh(
    new THREE.BoxGeometry(outerW + 10, goldTrimT, goldTrimDepth),
    ornateGoldMat
  );
  topGold.position.set(0, outerH / 2, -u(0.025));

  const bottomGold = topGold.clone();
  bottomGold.position.y = -outerH / 2;

  const leftGold = new THREE.Mesh(
    new THREE.BoxGeometry(goldTrimT, outerH + 10, goldTrimDepth),
    ornateGoldMat
  );
  leftGold.position.set(-outerW / 2, 0, -u(0.025));

  const rightGold = leftGold.clone();
  rightGold.position.x = outerW / 2;

  frame.add(topGold, bottomGold, leftGold, rightGold);

  // Four ornate gold corner rosettes
  const rosetteGeo = new THREE.CylinderGeometry(24, 26, u(0.105), 24);
  rosetteGeo.rotateX(Math.PI / 2);
  for (const x of [-(outerW - barThick) / 2, (outerW - barThick) / 2]) {
    for (const y of [-(outerH - barThick) / 2, (outerH - barThick) / 2]) {
      const rosette = new THREE.Mesh(rosetteGeo, ornateGoldMat);
      rosette.position.set(x, y, -u(0.02));
      frame.add(rosette);
    }
  }

  // Brass museum picture-lamp mounted on the wall above the frame
  const lampGroup = new THREE.Group();
  lampGroup.position.set(0, outerH / 2 + 22, -u(0.05));
  frame.add(lampGroup);

  const wallPlate = new THREE.Mesh(
    new THREE.BoxGeometry(120, 26, u(0.04)),
    ornateGoldMat
  );
  lampGroup.add(wallPlate);

  for (const armX of [-42, 42]) {
    const arm = new THREE.Mesh(
      new THREE.CylinderGeometry(4, 4, u(0.22), 12),
      ornateGoldMat
    );
    arm.rotation.x = Math.PI / 2;
    arm.position.set(armX, 6, u(0.11));
    lampGroup.add(arm);
  }

  const lampHood = new THREE.Mesh(
    new THREE.CylinderGeometry(13, 13, 280, 20),
    ornateGoldMat
  );
  lampHood.rotation.z = Math.PI / 2;
  lampHood.position.set(0, 6, u(0.22));
  lampHood.castShadow = true;
  lampGroup.add(lampHood);

  // Brass nameplate at the bottom of the frame
  const plaque = new THREE.Mesh(
    new THREE.BoxGeometry(210, 22, u(0.102)),
    ornateGoldMat
  );
  plaque.position.set(0, -(outerH - barThick) / 2, -u(0.02));
  frame.add(plaque);

  return group;
}
