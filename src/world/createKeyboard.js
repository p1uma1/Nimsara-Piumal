import * as THREE from "three";

// Replaces the keyboard with a wizard's elder wand, an unfolded Marauder's
// parchment scroll, and a stack of leather-bound spellbooks on the desk.

function createSpellScriptTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 256;
  const ctx = canvas.getContext("2d");

  ctx.fillStyle = "#e5d2ad";
  ctx.fillRect(0, 0, 512, 256);

  const vignette = ctx.createRadialGradient(256, 128, 30, 256, 128, 280);
  vignette.addColorStop(0, "rgba(255, 245, 220, 0.35)");
  vignette.addColorStop(1, "rgba(110, 72, 32, 0.45)");
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, 512, 256);

  ctx.strokeStyle = "rgba(95, 22, 18, 0.55)";
  ctx.lineWidth = 2;
  ctx.strokeRect(18, 16, 476, 224);

  // Arcane diagrams & runes
  ctx.strokeStyle = "rgba(60, 38, 18, 0.55)";
  ctx.beginPath();
  ctx.arc(115, 128, 52, 0, Math.PI * 2);
  ctx.arc(115, 128, 38, 0, Math.PI * 2);
  ctx.stroke();

  for (let i = 0; i < 7; i++) {
    const y = 52 + i * 24;
    ctx.beginPath();
    ctx.moveTo(195, y);
    ctx.lineTo(445 - ((i * 29) % 70), y);
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export async function createKeyboard() {
  const group = new THREE.Group();
  group.name = "WizardDeskScrollAndWand";
  // Desk top surface is at y = 2.31
  group.position.set(-0.95, 2.315, 0.72);

  const scrollMat = new THREE.MeshStandardMaterial({
    map: createSpellScriptTexture(),
    roughness: 0.88,
    metalness: 0.02,
    emissive: 0x2a1a0a,
    emissiveIntensity: 0.2,
  });

  const rollMat = new THREE.MeshStandardMaterial({
    color: 0xd8c196,
    roughness: 0.85,
  });

  // Unrolled parchment scroll in front of the newspaper
  const sheet = new THREE.Mesh(new THREE.BoxGeometry(1.05, 0.008, 0.48), scrollMat);
  sheet.castShadow = true;
  sheet.receiveShadow = true;
  group.add(sheet);

  const rollGeo = new THREE.CylinderGeometry(0.026, 0.026, 0.5, 20);
  rollGeo.rotateX(Math.PI / 2);
  const leftRoll = new THREE.Mesh(rollGeo, rollMat);
  leftRoll.position.set(-0.53, 0.018, 0);
  leftRoll.castShadow = true;

  const rightRoll = new THREE.Mesh(rollGeo, rollMat);
  rightRoll.position.set(0.53, 0.018, 0);
  rightRoll.castShadow = true;
  group.add(leftRoll, rightRoll);

  // Elder-style wand resting diagonally across the scroll
  const wandGroup = new THREE.Group();
  wandGroup.position.set(0.05, 0.028, 0.08);
  wandGroup.rotation.y = 0.24;
  group.add(wandGroup);

  const wandWood = new THREE.MeshStandardMaterial({
    color: 0x3b2010,
    roughness: 0.42,
    metalness: 0.15,
  });
  const wandGold = new THREE.MeshStandardMaterial({
    color: 0xd4af37,
    roughness: 0.28,
    metalness: 0.85,
  });

  const shaft = new THREE.Mesh(
    new THREE.CylinderGeometry(0.006, 0.016, 0.62, 16),
    wandWood
  );
  shaft.rotation.z = Math.PI / 2;
  shaft.castShadow = true;
  wandGroup.add(shaft);

  // Carved elder-wand nodes along the shaft
  for (const offset of [-0.22, -0.11, 0.0, 0.12]) {
    const node = new THREE.Mesh(new THREE.SphereGeometry(0.015, 14, 12), wandWood);
    node.position.x = offset;
    node.scale.set(1.3, 0.85, 0.85);
    wandGroup.add(node);
  }

  const ferrule = new THREE.Mesh(
    new THREE.CylinderGeometry(0.017, 0.017, 0.025, 16),
    wandGold
  );
  ferrule.rotation.z = Math.PI / 2;
  ferrule.position.x = -0.16;
  wandGroup.add(ferrule);

  // Faint Lumos glow at the wand tip
  const tipGem = new THREE.Mesh(
    new THREE.SphereGeometry(0.011, 12, 12),
    new THREE.MeshBasicMaterial({ color: 0xffe6a3 })
  );
  tipGem.position.x = 0.31;
  wandGroup.add(tipGem);

  // Stack of two leather-bound spellbooks to the left of the scroll
  const books = [
    {
      w: 0.46,
      h: 0.075,
      d: 0.34,
      color: 0x5c1317, // Gryffindor crimson leather
      pos: [-0.95, 0.038, -0.18],
      ry: 0.18,
    },
    {
      w: 0.42,
      h: 0.065,
      d: 0.31,
      color: 0x163828, // Slytherin / emerald leather
      pos: [-0.94, 0.108, -0.17],
      ry: -0.12,
    },
  ];

  const pageMat = new THREE.MeshStandardMaterial({
    color: 0xe6d4ad,
    roughness: 0.85,
  });

  for (const b of books) {
    const bookGroup = new THREE.Group();
    bookGroup.position.set(...b.pos);
    bookGroup.rotation.y = b.ry;

    const coverMat = new THREE.MeshStandardMaterial({
      color: b.color,
      roughness: 0.6,
      metalness: 0.08,
    });
    const cover = new THREE.Mesh(new THREE.BoxGeometry(b.w, b.h, b.d), coverMat);
    cover.castShadow = true;
    cover.receiveShadow = true;

    const pages = new THREE.Mesh(
      new THREE.BoxGeometry(b.w * 0.94, b.h * 0.78, b.d * 0.94),
      pageMat
    );
    pages.position.x = 0.012;

    const goldSpine = new THREE.Mesh(
      new THREE.BoxGeometry(0.015, b.h * 1.02, b.d * 0.85),
      wandGold
    );
    goldSpine.position.x = -b.w / 2;

    bookGroup.add(cover, pages, goldSpine);
    group.add(bookGroup);
  }

  return group;
}
