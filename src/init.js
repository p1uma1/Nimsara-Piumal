import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { CSS3DObject, CSS3DRenderer } from "three/addons/renderers/CSS3DRenderer.js";

import { loadingManager } from "./world/loaders.js";
import { createRoom } from "./world/createRoom.js";
import { createDesk } from "./world/createDesk.js";
import { createMonitor } from "./world/createMonitor.js";
import { createKeyboard } from "./world/createKeyboard.js";
import { createMouse } from "./world/createMouse.js";
import { createLights } from "./world/createLights.js";
import { createCVLetter } from "./world/createCVLetter.js";
import { createFloatingCandles } from "./world/createFloatingCandles.js";
import { createMonitorUI } from "./component/monitorUI/monitorUI.js";
import { CV_LETTER_POSITION, INTRO_START } from "./config.js";

function createRenderers(canvas) {
  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
    powerPreference: "high-performance",
  });
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 0.95;

  const cssRenderer = new CSS3DRenderer();
  cssRenderer.setSize(window.innerWidth, window.innerHeight);
  Object.assign(cssRenderer.domElement.style, {
    position: "fixed",
    top: "0",
    left: "0",
    pointerEvents: "none",
  });
  document.body.appendChild(cssRenderer.domElement);

  return { renderer, cssRenderer };
}

/**
 * Builds the scene. `onProgress(ratio)` is called while assets load (0..1).
 */
export async function initialize({ onProgress } = {}) {
  const canvas = document.querySelector(".webgl");

  loadingManager.onProgress = (_url, loaded, total) => onProgress?.(loaded / total);

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x0d0804);

  const camera = new THREE.PerspectiveCamera(42, window.innerWidth / window.innerHeight, 0.1, 100);
  camera.position.copy(INTRO_START.position);
  scene.add(camera);

  const { renderer, cssRenderer } = createRenderers(canvas);

  const controls = new OrbitControls(camera, canvas);
  controls.enabled = false; // enabled after the intro fly-in

  // Textured room & desk first so their textures count towards loading progress
  const floatingCandles = createFloatingCandles();
  scene.add(createRoom(), createDesk(), floatingCandles.object);

  // Build wall frame, desk artifacts and floating CV letter in parallel
  const [monitor, keyboard, mouse, cvLetter] = await Promise.all([
    createMonitor(),
    createKeyboard(),
    createMouse(),
    createCVLetter({
      position: CV_LETTER_POSITION,
      maxAnisotropy: renderer.capabilities.getMaxAnisotropy(),
    }),
  ]);

  scene.add(monitor, keyboard, mouse, cvLetter.object);
  createLights(scene);

  // Framed Daily Prophet HTML, attached to the wall frame's screen plane
  const monitorUI = createMonitorUI();
  const htmlScreen = new CSS3DObject(monitorUI);
  monitor.getObjectByName("screen").add(htmlScreen);

  // Compile shaders up front so the first frames don't stutter
  await renderer.compileAsync(scene, camera);

  return {
    canvas,
    scene,
    camera,
    renderer,
    cssRenderer,
    controls,
    monitor,
    monitorUI,
    cvLetter,
    floatingCandles,
  };
}
