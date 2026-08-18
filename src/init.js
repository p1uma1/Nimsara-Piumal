import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";

import { createRoom } from "./world/createRoom.js";
import { createDesk } from "./world/createDesk.js";
import { createMonitor } from "./world/createMonitor.js";
import { createKeyboard } from "./world/createKeyboard.js";
import { createMouse } from "./world/createMouse.js";
import { createLamp } from "./world/createLamp.js";
import { createWindow } from "./world/createWindow.js";
import { makeVisible } from "./assets/utils.js";
import { createMonitorUI } from "./component/monitorUI/monitorUI.js";
import { CSS3DObject, CSS3DRenderer } from "three/addons/renderers/CSS3DRenderer.js";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { createTreeMaterial } from "three/examples/jsm/generators/TreeGenerator.js";
import { createTableMoon } from "./world/createTableMoon.js";
import { createStars } from "./world/createStars.js";
import { createMoon } from "./world/createMoon.js";


const monitorCamera = {
  
  position: { x: -0.1406853496449473, y: 4.331521595330043, z: 3.7953989334813207 },
  target: { x: -0.028534775597033626, y: 4.141035565177295, z: -0.20474601795811392 }
}

export async function initialize() {
  // DOM
  const canvas = document.querySelector(".webgl");
  const loadingScreen = document.querySelector(".loading-screen");

  // Scene
  const scene = new THREE.Scene();
 

  // Camera
  const camera = new THREE.PerspectiveCamera(
    42,
    window.innerWidth / window.innerHeight,
    0.1,
    100
  );

  camera.position.set(7.5, 12.2, 7.5);
  scene.add(camera);

  // WebGL Renderer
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
  renderer.toneMappingExposure = 0.9;

  // CSS Renderer
  const cssRenderer = new CSS3DRenderer();

  cssRenderer.setSize(
    window.innerWidth,
    window.innerHeight
  );

  cssRenderer.domElement.style.position = "fixed";
  cssRenderer.domElement.style.top = "0";
  cssRenderer.domElement.style.left = "0";
  cssRenderer.domElement.style.pointerEvents = "none";

  document.body.appendChild(cssRenderer.domElement);

//   console.log(
//   "canvas:",
//   renderer.domElement.getBoundingClientRect()
// );

// console.log(
//   "css:",
//   cssRenderer.domElement.getBoundingClientRect()
// );
  // Controls
  const controls = new OrbitControls(camera, canvas);

  controls.enableDamping = true;
  controls.target.set(0, 2.8, 0);
  controls.maxPolarAngle = Math.PI / 2.05;
  controls.minDistance = 4;
  controls.maxDistance = 16;

  // World
  const monitor = await createMonitor();
  const keyboard =await createKeyboard();
  const stars = await createStars();
  const mouse = await createMouse();
  const table_moon = await createTableMoon();
  const screen = monitor.getObjectByName("screen"); //mesh for css3d elemnt
  const moon = await createMoon();

  scene.add(createRoom());
  scene.add(createDesk());
  scene.add(monitor);
  scene.add(keyboard);
  scene.add(mouse);
  scene.add(stars);
  scene.add(moon);
  // scene.add(table_moon);
  // scene.add(createWindow());


monitor.position.set(-1,2.5, -0.5);

// 2. Main moonlight
const moonLight = new THREE.DirectionalLight(
  0xffe4a3,
  0.1
);

moonLight.position.set(-3, 8, -4);

moonLight.target.position.set(0, 0, 0);

moonLight.castShadow = true;

moonLight.shadow.mapSize.set(2048, 2048);

moonLight.shadow.camera.left = -8;
moonLight.shadow.camera.right = 8;
moonLight.shadow.camera.top = 8;
moonLight.shadow.camera.bottom = -8;

scene.add(moonLight);
scene.add(moonLight.target);
// controls.disconnect()

const sunLight = new THREE.SpotLight(
  0xa8c7ff,
  50,                 // intensity
  30,                 // max distance
  Math.PI / 12,       // narrow cone
  0.3,                // soft edge
  1.5                 // decay
);

sunLight.position.set(2, 7, -3);

sunLight.target.position.set(-4, 5, -7);

sunLight.castShadow = true;

scene.add(sunLight);
scene.add(sunLight.target);



  // 3. Slight soft blue fill near the open side
const moonFill = new THREE.HemisphereLight(
  0x7896c8, // sky/moon
  0x090909, // floor/bottom
  0.25
);

scene.add(moonFill);

  // Monitor HTML
  const monitorUI = createMonitorUI();
  const htmlScreen = new CSS3DObject(monitorUI);
  
htmlScreen.position.set(0, 0, 0);

htmlScreen.scale.set(1, 1, 1);

  screen.add(htmlScreen);

camera.position.set(
  -0.9880206651983393,
  3.308460545850907,
  3.820360452896478
);

controls.target.set(
  -0.8758700911504307,
  3.117974515698161,
  -0.1797844985429566
);

controls.update();
  return {
    canvas,
    loadingScreen,
    scene,
    camera,
    renderer,
    cssRenderer,
    controls,
    monitor,
    monitorUI,
    htmlScreen,
    moon,
    monitorCamera
  };
}
