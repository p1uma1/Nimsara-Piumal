import * as THREE from "three";
import { profile } from "../content.js";

// A floating "Hogwarts letter" envelope. Hover makes it turn to face you and glow;
// click/tap pops the wax-sealed flap open and opens the CV.

const WIDTH = 0.5;
const HEIGHT = 0.33;
const DEPTH = 0.008;

const INK = "#1f4d2c"; // emerald-green ink
const SEAL_RED = "#7d0f12";
const SCRIPT_FONT = '"IM Fell English", "Times New Roman", serif';

const TEX_W = 1024;
const TEX_H = Math.round((TEX_W * HEIGHT) / WIDTH);

async function waitForFonts() {
  if (!document.fonts?.load) return;
  const timeout = new Promise((resolve) => setTimeout(resolve, 1500));
  await Promise.race([
    Promise.all([
      document.fonts.load(`italic 48px ${SCRIPT_FONT}`),
      document.fonts.load(`48px ${SCRIPT_FONT}`),
    ]).catch(() => {}),
    timeout,
  ]);
}

function makeCanvas(width = TEX_W, height = TEX_H) {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  return [canvas, canvas.getContext("2d")];
}

function paintParchment(ctx, width, height, base = "#eadcbc") {
  ctx.fillStyle = base;
  ctx.fillRect(0, 0, width, height);

  // Aged edges
  const vignette = ctx.createRadialGradient(
    width / 2,
    height / 2,
    Math.min(width, height) * 0.25,
    width / 2,
    height / 2,
    Math.max(width, height) * 0.7
  );
  vignette.addColorStop(0, "rgba(255, 250, 235, 0.25)");
  vignette.addColorStop(1, "rgba(120, 85, 40, 0.35)");
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, width, height);

  // Paper fibres / speckles
  for (let i = 0; i < 900; i++) {
    ctx.fillStyle = `rgba(110, 80, 40, ${Math.random() * 0.08})`;
    ctx.fillRect(Math.random() * width, Math.random() * height, 1 + Math.random() * 2, 1 + Math.random() * 2);
  }
}

function toTexture(canvas, maxAnisotropy) {
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = maxAnisotropy;
  return texture;
}

function createFrontTexture(maxAnisotropy) {
  const [canvas, ctx] = makeCanvas();
  paintParchment(ctx, TEX_W, TEX_H);

  ctx.fillStyle = INK;
  ctx.textBaseline = "alphabetic";

  const lines = [
    { text: "To the Curious Visitor,", size: 58 },
    { text: "The Desk Beneath the Moon,", size: 50 },
    { text: "The Portfolio of " + profile.name + ",", size: 50 },
    { text: "Somewhere on the Internet", size: 50 },
  ];

  let y = TEX_H * 0.36;
  const x = TEX_W * 0.2;
  for (const line of lines) {
    ctx.font = `italic ${line.size}px ${SCRIPT_FONT}`;
    ctx.fillText(line.text, x, y);
    y += line.size * 1.35;
  }

  // Stamp-like label
  ctx.font = `600 26px ${SCRIPT_FONT}`;
  ctx.fillStyle = "rgba(125, 15, 18, 0.85)";
  ctx.textAlign = "right";
  ctx.fillText("CURRICULUM VITAE · OPEN ME", TEX_W - 48, TEX_H - 40);

  return toTexture(canvas, maxAnisotropy);
}

function createBackTexture(maxAnisotropy) {
  const [canvas, ctx] = makeCanvas();
  paintParchment(ctx, TEX_W, TEX_H, "#e4d4b1");

  // Side and bottom folds of the envelope
  ctx.strokeStyle = "rgba(90, 60, 25, 0.35)";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(0, TEX_H);
  ctx.lineTo(TEX_W * 0.5, TEX_H * 0.48);
  ctx.lineTo(TEX_W, TEX_H);
  ctx.stroke();

  return toTexture(canvas, maxAnisotropy);
}

function createFlapTexture(maxAnisotropy) {
  const [canvas, ctx] = makeCanvas(512, 256);
  paintParchment(ctx, 512, 256, "#dccaa3");
  return toTexture(canvas, maxAnisotropy);
}

function createSealTexture(maxAnisotropy) {
  const size = 256;
  const [canvas, ctx] = makeCanvas(size, size);
  const c = size / 2;

  const wax = ctx.createRadialGradient(c * 0.8, c * 0.75, size * 0.05, c, c, c);
  wax.addColorStop(0, "#b3262b");
  wax.addColorStop(0.7, SEAL_RED);
  wax.addColorStop(1, "#4a0709");
  ctx.fillStyle = wax;
  ctx.fillRect(0, 0, size, size);

  // Embossed ring
  ctx.strokeStyle = "rgba(40, 0, 0, 0.55)";
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.arc(c, c, c * 0.7, 0, Math.PI * 2);
  ctx.stroke();

  // Monogram
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.font = `italic 120px ${SCRIPT_FONT}`;
  ctx.fillStyle = "rgba(40, 0, 0, 0.6)";
  ctx.fillText(profile.name[0], c + 3, c + 7);
  ctx.fillStyle = "rgba(255, 170, 160, 0.35)";
  ctx.fillText(profile.name[0], c, c + 4);

  return toTexture(canvas, maxAnisotropy);
}

function createPaperTexture(maxAnisotropy) {
  const [canvas, ctx] = makeCanvas(512, 400);
  paintParchment(ctx, 512, 400, "#f3ead6");

  ctx.fillStyle = INK;
  ctx.textAlign = "center";
  ctx.font = `italic 44px ${SCRIPT_FONT}`;
  ctx.fillText("Curriculum Vitae", 256, 70);
  ctx.font = `28px ${SCRIPT_FONT}`;
  ctx.fillText(profile.name, 256, 112);

  // Handwritten-looking lines
  ctx.strokeStyle = "rgba(31, 77, 44, 0.45)";
  ctx.lineWidth = 3;
  for (let i = 0; i < 6; i++) {
    const y = 160 + i * 36;
    const length = 300 + Math.random() * 100;
    ctx.beginPath();
    ctx.moveTo(56, y);
    ctx.lineTo(56 + length, y);
    ctx.stroke();
  }

  return toTexture(canvas, maxAnisotropy);
}

function glowingMaterial(texture, extra = {}) {
  return new THREE.MeshStandardMaterial({
    map: texture,
    emissive: 0xffffff,
    emissiveMap: texture,
    emissiveIntensity: 0.35,
    roughness: 0.85,
    metalness: 0,
    ...extra,
  });
}

function createSparkles(count = 40) {
  const positions = new Float32Array(count * 3);
  const seeds = [];

  for (let i = 0; i < count; i++) {
    seeds.push({
      angle: Math.random() * Math.PI * 2,
      radius: 0.2 + Math.random() * 0.2,
      speed: 0.08 + Math.random() * 0.12,
      offset: Math.random(),
    });
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));

  const points = new THREE.Points(
    geometry,
    new THREE.PointsMaterial({
      color: 0xffd98a,
      size: 0.014,
      transparent: true,
      opacity: 0.8,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    })
  );

  function update(time) {
    for (let i = 0; i < count; i++) {
      const s = seeds[i];
      const life = (time * s.speed + s.offset) % 1; // 0..1, rising
      const angle = s.angle + time * 0.3;
      positions[i * 3] = Math.cos(angle) * s.radius;
      positions[i * 3 + 1] = (life - 0.5) * 0.5;
      positions[i * 3 + 2] = Math.sin(angle) * s.radius * 0.6;
    }
    geometry.attributes.position.needsUpdate = true;
  }

  return { points, update };
}

const easeOutBack = (t) => {
  const c1 = 1.70158;
  const c3 = c1 + 1;
  return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
};

export async function createCVLetter({ position, maxAnisotropy = 1 } = {}) {
  await waitForFonts();

  // root: position + bob, faces the camera (Y only)
  // envelope: spin / flutter
  const root = new THREE.Group();
  root.name = "CVLetter";
  if (position) root.position.copy(position);
  const baseY = root.position.y;

  const envelope = new THREE.Group();
  root.add(envelope);

  const edgeMaterial = new THREE.MeshStandardMaterial({
    color: 0xd9c7a0,
    emissive: 0xd9c7a0,
    emissiveIntensity: 0.25,
    roughness: 0.9,
  });
  const frontMaterial = glowingMaterial(createFrontTexture(maxAnisotropy));
  const backMaterial = glowingMaterial(createBackTexture(maxAnisotropy));

  // BoxGeometry material order: +x, -x, +y, -y, +z (front), -z (back)
  const body = new THREE.Mesh(new THREE.BoxGeometry(WIDTH, HEIGHT, DEPTH), [
    edgeMaterial,
    edgeMaterial,
    edgeMaterial,
    edgeMaterial,
    frontMaterial,
    backMaterial,
  ]);
  body.castShadow = true;
  envelope.add(body);

  // Letter paper tucked inside; slides up when opened
  const paper = new THREE.Mesh(
    new THREE.PlaneGeometry(WIDTH * 0.88, HEIGHT * 0.86),
    glowingMaterial(createPaperTexture(maxAnisotropy), { side: THREE.DoubleSide })
  );
  paper.position.set(0, 0, -DEPTH * 0.2);
  paper.visible = false;
  envelope.add(paper);

  // Flap hinged on the top edge of the back
  const flapPivot = new THREE.Group();
  flapPivot.position.set(0, HEIGHT / 2, -DEPTH / 2 - 0.0008);
  envelope.add(flapPivot);

  const flapShape = new THREE.Shape();
  flapShape.moveTo(-WIDTH / 2, 0);
  flapShape.lineTo(WIDTH / 2, 0);
  flapShape.lineTo(0, -HEIGHT * 0.58);
  flapShape.closePath();

  const flapGeometry = new THREE.ShapeGeometry(flapShape);
  // Map UVs to the bounding box so the parchment texture covers the triangle
  flapGeometry.computeBoundingBox();
  const { min, max } = flapGeometry.boundingBox;
  const uv = flapGeometry.attributes.uv;
  const pos = flapGeometry.attributes.position;
  for (let i = 0; i < uv.count; i++) {
    uv.setXY(i, (pos.getX(i) - min.x) / (max.x - min.x), (pos.getY(i) - min.y) / (max.y - min.y));
  }

  const flap = new THREE.Mesh(
    flapGeometry,
    glowingMaterial(createFlapTexture(maxAnisotropy), { side: THREE.DoubleSide })
  );
  flapPivot.add(flap);

  // Wax seal on the tip of the flap
  const sealGeometry = new THREE.CylinderGeometry(0.042, 0.045, 0.01, 40);
  sealGeometry.rotateX(-Math.PI / 2); // cap faces -Z (outwards from the back)
  const sealSide = new THREE.MeshStandardMaterial({ color: SEAL_RED, roughness: 0.35, metalness: 0.1 });
  const sealCap = new THREE.MeshStandardMaterial({
    map: createSealTexture(maxAnisotropy),
    roughness: 0.3,
    metalness: 0.1,
    emissive: 0x330000,
    emissiveIntensity: 0.6,
  });
  // CylinderGeometry groups: side, top, bottom
  const seal = new THREE.Mesh(sealGeometry, [sealSide, sealCap, sealSide]);
  seal.position.set(0, -HEIGHT * 0.44, -0.005);
  seal.castShadow = true;
  flapPivot.add(seal);

  const sparkles = createSparkles();
  root.add(sparkles.points);

  // Warm magical glow so the letter reads in the dark room
  const glow = new THREE.PointLight(0xffd59a, 0.6, 1.4, 2);
  glow.position.set(0, 0, 0.25);
  root.add(glow);

  // Generous invisible hit target that doesn't spin, so it's easy to click/tap
  const hitArea = new THREE.Mesh(
    new THREE.SphereGeometry(WIDTH * 0.62, 12, 8),
    new THREE.MeshBasicMaterial({ visible: false })
  );
  root.add(hitArea);

  const glowMaterials = [frontMaterial, backMaterial, flap.material, paper.material];

  let hovered = false;
  let hoverAmount = 0; // eased 0..1
  let spin = 0;
  let openStart = -Infinity;
  const OPEN_DURATION = 2.4; // seconds the flap stays open

  const cameraPosition = new THREE.Vector3();

  function setHovered(value) {
    hovered = value;
  }

  function open() {
    openStart = performance.now() / 1000;
  }

  function update(time, delta, camera) {
    const sinceOpen = performance.now() / 1000 - openStart;
    const isOpen = sinceOpen >= 0 && sinceOpen < OPEN_DURATION;
    const focused = hovered || isOpen;

    hoverAmount = THREE.MathUtils.damp(hoverAmount, focused ? 1 : 0, 6, delta);

    // Float
    root.position.y = baseY + Math.sin(time * 1.4) * 0.05;

    // Face the camera horizontally
    camera.getWorldPosition(cameraPosition);
    root.lookAt(cameraPosition.x, root.position.y, cameraPosition.z);

    // Slow spin that settles to face the viewer while hovered / opening
    if (!focused) spin += delta * 0.45;
    const nearestFront = Math.round(spin / (Math.PI * 2)) * Math.PI * 2;
    if (focused) spin = THREE.MathUtils.damp(spin, nearestFront, 5, delta);

    envelope.rotation.y = spin;
    envelope.rotation.z = Math.sin(time * 1.1) * 0.08 * (1 - hoverAmount);
    envelope.rotation.x = Math.sin(time * 0.9 + 1) * 0.06 * (1 - hoverAmount);

    const scale = 1 + hoverAmount * 0.12;
    envelope.scale.setScalar(scale);

    for (const material of glowMaterials) {
      material.emissiveIntensity = 0.35 + hoverAmount * 0.35;
    }
    glow.intensity = 0.6 + hoverAmount * 0.9;

    // Open animation: flap swings up, paper peeks out, then everything closes again
    const t = sinceOpen;
    let openAmount = 0;
    if (isOpen) {
      const opening = Math.min(t / 0.45, 1);
      const closing = Math.min(Math.max((t - (OPEN_DURATION - 0.5)) / 0.5, 0), 1);
      openAmount = easeOutBack(opening) * (1 - closing);
    }
    flapPivot.rotation.x = openAmount * 2.7;
    paper.visible = openAmount > 0.01;
    paper.position.y = Math.max(openAmount, 0) * HEIGHT * 0.5;

    sparkles.update(time);
    sparkles.points.material.opacity = 0.55 + hoverAmount * 0.45;
  }

  return { object: root, hitArea, setHovered, open, update, url: profile.cvUrl };
}
