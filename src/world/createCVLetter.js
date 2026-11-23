import * as THREE from "three";
import { profile } from "../content.js";

// A floating "Hogwarts letter" envelope.
// On hover:
//   - Magnetic 3D parallax tilt towards the cursor + pulls closer to the camera
//   - Wax seal pulses with a warm ember glow, top flap teases open ~22°, CV parchment peeks out
//   - Golden/emerald shimmer band sweeps across the calligraphy ink as it tilts
//   - Sparkles switch from drifting upward to swirling in a vortex
// On click/tap:
//   - Flap pops fully open, inner parchment slides up, and the CV opens.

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
    ctx.fillRect(
      Math.random() * width,
      Math.random() * height,
      1 + Math.random() * 2,
      1 + Math.random() * 2
    );
  }
}

function toTexture(canvas, maxAnisotropy) {
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = maxAnisotropy;
  return texture;
}

const ADDRESS_LINES = [
  { text: "To the Curious Visitor,", size: 58 },
  { text: "The Desk Beneath the Moon,", size: 50 },
  { text: "The Portfolio of " + profile.name + ",", size: 50 },
  { text: "Somewhere on the Internet", size: 50 },
];

function drawFrontCalligraphy(ctx, { inkFill, stampFill, borderColor }) {
  // Subtle decorative double border frame
  if (borderColor) {
    ctx.strokeStyle = borderColor;
    ctx.lineWidth = 2;
    ctx.strokeRect(28, 28, TEX_W - 56, TEX_H - 56);
    ctx.lineWidth = 1;
    ctx.strokeRect(36, 36, TEX_W - 72, TEX_H - 72);
  }

  ctx.fillStyle = inkFill;
  ctx.textAlign = "left";
  ctx.textBaseline = "alphabetic";

  let y = TEX_H * 0.36;
  const x = TEX_W * 0.2;
  for (const line of ADDRESS_LINES) {
    ctx.font = `italic ${line.size}px ${SCRIPT_FONT}`;
    ctx.fillText(line.text, x, y);
    y += line.size * 1.35;
  }

  // Stamp-like label
  ctx.font = `600 26px ${SCRIPT_FONT}`;
  ctx.fillStyle = stampFill;
  ctx.textAlign = "right";
  ctx.fillText("CURRICULUM VITAE · OPEN ME", TEX_W - 48, TEX_H - 46);
}

// Pre-render the base parchment + calligraphy once, then composite a moving metallic foil sheen on hover
function createDynamicFrontSheet(maxAnisotropy) {
  const [baseCanvas, baseCtx] = makeCanvas();
  paintParchment(baseCtx, TEX_W, TEX_H);
  drawFrontCalligraphy(baseCtx, {
    inkFill: INK,
    stampFill: "rgba(125, 15, 18, 0.85)",
    borderColor: "rgba(110, 80, 40, 0.25)",
  });

  // Mask containing ONLY the calligraphy & frame so the shimmer affects the ink and gold border
  const [inkMaskCanvas, inkMaskCtx] = makeCanvas();
  drawFrontCalligraphy(inkMaskCtx, {
    inkFill: "#ffffff",
    stampFill: "#ffffff",
    borderColor: "rgba(255, 255, 255, 0.7)",
  });

  const [shimmerWorkCanvas, shimmerWorkCtx] = makeCanvas();
  const [liveCanvas, liveCtx] = makeCanvas();
  liveCtx.drawImage(baseCanvas, 0, 0);

  const texture = toTexture(liveCanvas, maxAnisotropy);

  function renderShimmer(phase, intensity) {
    liveCtx.globalCompositeOperation = "source-over";
    liveCtx.drawImage(baseCanvas, 0, 0);

    if (intensity <= 0.01) {
      texture.needsUpdate = true;
      return;
    }

    // Warm candlelight hotspot across the parchment
    const spotX = TEX_W * (0.5 + (phase - 0.5) * 0.55);
    const spotY = TEX_H * 0.48;
    const candle = liveCtx.createRadialGradient(spotX, spotY, 10, spotX, spotY, TEX_W * 0.55);
    candle.addColorStop(0, `rgba(255, 232, 175, ${0.22 * intensity})`);
    candle.addColorStop(1, "rgba(255, 232, 175, 0)");
    liveCtx.fillStyle = candle;
    liveCtx.fillRect(0, 0, TEX_W, TEX_H);

    // Metallic emerald-gold shimmer band clipped strictly to the ink mask
    shimmerWorkCtx.globalCompositeOperation = "source-over";
    shimmerWorkCtx.clearRect(0, 0, TEX_W, TEX_H);
    shimmerWorkCtx.drawImage(inkMaskCanvas, 0, 0);

    shimmerWorkCtx.globalCompositeOperation = "source-in";
    const bandCenter = (phase * 1.4 - 0.2) * TEX_W;
    const bandWidth = TEX_W * 0.34;
    const grad = shimmerWorkCtx.createLinearGradient(
      bandCenter - bandWidth,
      0,
      bandCenter + bandWidth,
      TEX_H * 0.65
    );
    grad.addColorStop(0, "rgba(46, 168, 102, 0)");
    grad.addColorStop(0.35, `rgba(72, 219, 133, ${0.75 * intensity})`);
    grad.addColorStop(0.5, `rgba(255, 235, 165, ${0.95 * intensity})`);
    grad.addColorStop(0.65, `rgba(72, 219, 133, ${0.75 * intensity})`);
    grad.addColorStop(1, "rgba(46, 168, 102, 0)");
    shimmerWorkCtx.fillStyle = grad;
    shimmerWorkCtx.fillRect(0, 0, TEX_W, TEX_H);

    liveCtx.save();
    liveCtx.globalCompositeOperation = "lighter";
    liveCtx.drawImage(shimmerWorkCanvas, 0, 0);
    liveCtx.restore();

    texture.needsUpdate = true;
  }

  return { texture, renderShimmer };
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
  wax.addColorStop(0, "#c82d33");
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
  ctx.fillStyle = "rgba(255, 195, 175, 0.42)";
  ctx.fillText(profile.name[0], c, c + 4);

  return toTexture(canvas, maxAnisotropy);
}

function createPaperTexture(maxAnisotropy) {
  const [canvas, ctx] = makeCanvas(512, 400);
  paintParchment(ctx, 512, 400, "#f3ead6");

  // Thin gold header border so the top edge is unmistakable when peeking out
  ctx.strokeStyle = "rgba(175, 130, 55, 0.75)";
  ctx.lineWidth = 3;
  ctx.strokeRect(18, 16, 512 - 36, 400 - 32);

  ctx.fillStyle = INK;
  ctx.textAlign = "center";
  ctx.font = `italic 42px ${SCRIPT_FONT}`;
  ctx.fillText("Curriculum Vitae", 256, 64);
  ctx.font = `26px ${SCRIPT_FONT}`;
  ctx.fillText(profile.name, 256, 102);

  // Handwritten-looking lines
  ctx.strokeStyle = "rgba(31, 77, 44, 0.45)";
  ctx.lineWidth = 3;
  for (let i = 0; i < 6; i++) {
    const y = 152 + i * 36;
    const length = 300 + ((i * 37) % 100);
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
    roughness: 0.82,
    metalness: 0.04,
    ...extra,
  });
}

function createSparkles(count = 48) {
  const positions = new Float32Array(count * 3);
  const seeds = [];

  for (let i = 0; i < count; i++) {
    seeds.push({
      angle: Math.random() * Math.PI * 2,
      radius: 0.22 + Math.random() * 0.22,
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
      size: 0.015,
      transparent: true,
      opacity: 0.8,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    })
  );

  function update(time, hoverAmount) {
    const swirlBoost = 1 + hoverAmount * 3.2;
    const radiusScale = 1 - hoverAmount * 0.18;

    for (let i = 0; i < count; i++) {
      const s = seeds[i];
      const life = (time * s.speed * (1 + hoverAmount * 0.8) + s.offset) % 1;
      const angle = s.angle + time * 0.35 * swirlBoost + life * hoverAmount * 2.2;
      const r = s.radius * radiusScale;

      positions[i * 3] = Math.cos(angle) * r;
      positions[i * 3 + 1] = (life - 0.5) * 0.5;
      positions[i * 3 + 2] = Math.sin(angle) * r * 0.65;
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
  // envelope: spin / magnetic tilt / pull-forward
  const root = new THREE.Group();
  root.name = "CVLetter";
  if (position) root.position.copy(position);
  const baseY = root.position.y;

  const envelope = new THREE.Group();
  root.add(envelope);

  const edgeMaterial = new THREE.MeshStandardMaterial({
    color: 0xd9c7a0,
    emissive: 0xffd699,
    emissiveIntensity: 0.22,
    roughness: 0.85,
  });

  const frontSheet = createDynamicFrontSheet(maxAnisotropy);
  const frontMaterial = glowingMaterial(frontSheet.texture);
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

  // Letter paper tucked inside; peeks out on hover and slides up when opened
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
  flapGeometry.computeBoundingBox();
  const { min, max } = flapGeometry.boundingBox;
  const uv = flapGeometry.attributes.uv;
  const pos = flapGeometry.attributes.position;
  for (let i = 0; i < uv.count; i++) {
    uv.setXY(
      i,
      (pos.getX(i) - min.x) / (max.x - min.x),
      (pos.getY(i) - min.y) / (max.y - min.y)
    );
  }

  const flap = new THREE.Mesh(
    flapGeometry,
    glowingMaterial(createFlapTexture(maxAnisotropy), { side: THREE.DoubleSide })
  );
  flapPivot.add(flap);

  // Wax seal on the tip of the flap (plus a small front emblem badge on hover)
  const sealGeometry = new THREE.CylinderGeometry(0.042, 0.045, 0.01, 40);
  sealGeometry.rotateX(-Math.PI / 2); // cap faces -Z (outwards from the back)
  const sealTexture = createSealTexture(maxAnisotropy);
  const sealSide = new THREE.MeshStandardMaterial({
    color: SEAL_RED,
    roughness: 0.35,
    metalness: 0.1,
    emissive: 0x55080a,
    emissiveIntensity: 0.4,
  });
  const sealCap = new THREE.MeshStandardMaterial({
    map: sealTexture,
    roughness: 0.28,
    metalness: 0.12,
    emissive: 0x6a0b0e,
    emissiveIntensity: 0.6,
  });
  const seal = new THREE.Mesh(sealGeometry, [sealSide, sealCap, sealSide]);
  seal.position.set(0, -HEIGHT * 0.44, -0.005);
  seal.castShadow = true;
  flapPivot.add(seal);

  // Matching front wax seal stamp in the bottom-left corner so you can see the ember pulse from the front too
  const frontSealGeom = new THREE.CylinderGeometry(0.033, 0.036, 0.008, 36);
  frontSealGeom.rotateX(Math.PI / 2); // cap faces +Z (front)
  const frontSeal = new THREE.Mesh(frontSealGeom, [sealSide, sealCap, sealSide]);
  frontSeal.position.set(-WIDTH * 0.36, -HEIGHT * 0.32, DEPTH / 2 + 0.003);
  envelope.add(frontSeal);

  const sparkles = createSparkles();
  root.add(sparkles.points);

  // Warm magical glow so the letter reads in the dark room
  const glow = new THREE.PointLight(0xffd59a, 0.6, 1.6, 2);
  glow.position.set(0, 0, 0.28);
  root.add(glow);

  // Generous invisible hit target that doesn't spin, so it's easy to click/tap
  const hitArea = new THREE.Mesh(
    new THREE.SphereGeometry(WIDTH * 0.65, 16, 12),
    new THREE.MeshBasicMaterial({ visible: false })
  );
  root.add(hitArea);

  const glowMaterials = [frontMaterial, backMaterial, flap.material, paper.material];

  let hovered = false;
  let hoverAmount = 0; // eased 0..1
  let targetTiltX = 0;
  let targetTiltY = 0;
  let tiltX = 0;
  let tiltY = 0;
  let shimmerPhase = 0.5;
  let lastShimmerPhase = -1;
  let lastShimmerIntensity = -1;
  let spin = 0;
  let openStart = -Infinity;
  const OPEN_DURATION = 2.4; // seconds the flap stays open

  const cameraPosition = new THREE.Vector3();
  const localHit = new THREE.Vector3();

  /**
   * @param {boolean} value
   * @param {THREE.Vector3} [worldHitPoint] intersection point on hitArea for magnetic 3D tilt
   */
  function setHovered(value, worldHitPoint) {
    hovered = value;
    if (value && worldHitPoint) {
      localHit.copy(worldHitPoint);
      root.worldToLocal(localHit);
      const nx = THREE.MathUtils.clamp(localHit.x / (WIDTH * 0.5), -1, 1);
      const ny = THREE.MathUtils.clamp(localHit.y / (HEIGHT * 0.5), -1, 1);
      // Lean toward the cursor in 3D space
      targetTiltY = nx * 0.38;
      targetTiltX = -ny * 0.32;
    } else if (!value) {
      targetTiltX = 0;
      targetTiltY = 0;
    }
  }

  function open() {
    openStart = performance.now() / 1000;
  }

  function update(time, delta, camera) {
    const sinceOpen = performance.now() / 1000 - openStart;
    const isOpen = sinceOpen >= 0 && sinceOpen < OPEN_DURATION;
    const focused = hovered || isOpen;

    hoverAmount = THREE.MathUtils.damp(hoverAmount, focused ? 1 : 0, 7, delta);
    tiltX = THREE.MathUtils.damp(tiltX, focused ? targetTiltX : 0, 10, delta);
    tiltY = THREE.MathUtils.damp(tiltY, focused ? targetTiltY : 0, 10, delta);

    // Float slightly higher when hovered
    root.position.y = baseY + Math.sin(time * 1.4) * 0.05 + hoverAmount * 0.045;

    // Face the camera horizontally
    camera.getWorldPosition(cameraPosition);
    root.lookAt(cameraPosition.x, root.position.y, cameraPosition.z);

    // Slow spin that settles to face the viewer while hovered / opening, plus magnetic yaw
    if (!focused) spin += delta * 0.45;
    const nearestFront = Math.round(spin / (Math.PI * 2)) * Math.PI * 2;
    if (focused) spin = THREE.MathUtils.damp(spin, nearestFront, 6, delta);

    envelope.rotation.y = spin + tiltY;
    envelope.rotation.x =
      Math.sin(time * 0.9 + 1) * 0.06 * (1 - hoverAmount) + tiltX;
    envelope.rotation.z =
      Math.sin(time * 1.1) * 0.08 * (1 - hoverAmount) - tiltY * 0.25;

    // Pull closer to the camera & scale up slightly
    envelope.position.z = hoverAmount * 0.14;
    envelope.position.x = tiltY * 0.06;
    envelope.position.y = -tiltX * 0.05;
    envelope.scale.setScalar(1 + hoverAmount * 0.14);

    // Ink foil shimmer sweep driven by cursor tilt + gentle idle drift while hovered
    if (hoverAmount > 0.01) {
      const targetPhase = THREE.MathUtils.clamp(
        0.5 + (tiltY / 0.38) * 0.42 + Math.sin(time * 1.8) * 0.18,
        0,
        1
      );
      shimmerPhase = THREE.MathUtils.damp(shimmerPhase, targetPhase, 8, delta);
    }
    if (
      Math.abs(shimmerPhase - lastShimmerPhase) > 0.008 ||
      Math.abs(hoverAmount - lastShimmerIntensity) > 0.015
    ) {
      frontSheet.renderShimmer(shimmerPhase, hoverAmount);
      lastShimmerPhase = shimmerPhase;
      lastShimmerIntensity = hoverAmount;
    }

    for (const material of glowMaterials) {
      material.emissiveIntensity = 0.35 + hoverAmount * 0.38;
    }
    edgeMaterial.emissiveIntensity = 0.22 + hoverAmount * 0.5;

    // Wax seal warm ember pulse on hover
    const sealPulse = 0.5 + 0.5 * Math.sin(time * 5.2);
    sealCap.emissiveIntensity = 0.6 + hoverAmount * (0.9 + sealPulse * 0.8);
    sealSide.emissiveIntensity = 0.4 + hoverAmount * (0.7 + sealPulse * 0.6);
    const sealScale = 1 + hoverAmount * (0.08 + sealPulse * 0.06);
    frontSeal.scale.setScalar(sealScale);
    seal.scale.setScalar(sealScale);

    glow.intensity = 0.6 + hoverAmount * (1.2 + sealPulse * 0.25);

    // Flap & parchment:
    // - On hover: teases open ~24° and parchment peeks out the top
    // - On click: pops fully open (2.7 rad) and parchment slides out 50% of envelope height
    let clickOpenAmount = 0;
    if (isOpen) {
      const opening = Math.min(sinceOpen / 0.45, 1);
      const closing = Math.min(Math.max((sinceOpen - (OPEN_DURATION - 0.5)) / 0.5, 0), 1);
      clickOpenAmount = easeOutBack(opening) * (1 - closing);
    }

    const hoverTeaseFlap = hoverAmount * (0.48 + Math.sin(time * 3.4) * 0.05);
    const hoverTeasePaper = hoverAmount * (0.13 + Math.sin(time * 3.4) * 0.015);

    flapPivot.rotation.x = Math.max(hoverTeaseFlap, clickOpenAmount * 2.7);
    const paperLift = Math.max(hoverTeasePaper, Math.max(clickOpenAmount, 0) * 0.52);
    paper.visible = paperLift > 0.008;
    paper.position.y = paperLift * HEIGHT;

    sparkles.update(time, hoverAmount);
    sparkles.points.material.opacity = 0.55 + hoverAmount * 0.45;
  }

  return { object: root, hitArea, setHovered, open, update, url: profile.cvUrl };
}
