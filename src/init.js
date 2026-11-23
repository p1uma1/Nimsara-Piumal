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
import { CV_LETTER_POSITION, getCameraStages, MONITOR_UI_SCALE } from "./config.js";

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
  camera.position.copy(getCameraStages().left.position);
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

  // Framed Daily Prophet HTML, synced to the wall frame's screen plane in CSS pixel units
  // (1 CSS pixel of monitorUI = 1 unit in cssScene, so htmlScreen has matrix3d scale = 1.0
  // instead of 0.0038, preventing browser compositor perspective texture downscaling/blur).
  const screenMesh = monitor.getObjectByName("screen");
  const monitorUI = createMonitorUI();
  const htmlScreen = new CSS3DObject(monitorUI);

  const cssScene = new THREE.Scene();
  cssScene.add(htmlScreen);
  const cssCamera = camera.clone();

  const worldPos = new THREE.Vector3();
  const worldQuat = new THREE.Quaternion();
  const worldScale = new THREE.Vector3();

  const rawCssRender = cssRenderer.render.bind(cssRenderer);
  cssRenderer.render = (_scene, activeCamera) => {
    screenMesh.updateWorldMatrix(true, false);
    screenMesh.matrixWorld.decompose(worldPos, worldQuat, worldScale);

    const unitScale = MONITOR_UI_SCALE / worldScale.x;

    htmlScreen.position.copy(worldPos).multiplyScalar(unitScale);
    htmlScreen.quaternion.copy(worldQuat);
    htmlScreen.scale.set(1, 1, 1);

    cssCamera.fov = activeCamera.fov;
    cssCamera.aspect = activeCamera.aspect;
    cssCamera.near = activeCamera.near * unitScale;
    cssCamera.far = activeCamera.far * unitScale;
    cssCamera.updateProjectionMatrix();

    cssCamera.position.copy(activeCamera.position).multiplyScalar(unitScale);
    cssCamera.quaternion.copy(activeCamera.quaternion);
    cssCamera.scale.set(1, 1, 1);
    cssCamera.updateMatrixWorld(true);

    rawCssRender(cssScene, cssCamera);
  };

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
