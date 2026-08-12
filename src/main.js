import "./style.css";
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
import { setupMoon } from "./monitor-screen.js";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";


const monitorCamera = {
  position: { x: -0.1406853496449473, y: 4.331521595330043, z: 3.7953989334813207 },
  target: { x: -0.028534775597033626, y: 4.141035565177295, z: -0.20474601795811392 }
}

async function initialize() {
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

  camera.position.set(7.5, 6.2, 9.5);
  scene.add(camera);

  const loader = new GLTFLoader();

  let moonObject = null; 

  loader.load(
    "/models/moon_small.glb",
    (gltf) => {
      const moon = gltf.scene;

      moon.scale.set(0.6, 0.6, 0.6);
      moon.position.set(-4, 5, -7);
      

      scene.add(moon);
      moonObject = moon;
    }
  );
  const moon = scene.getObjectByName("moon")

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

  // Controls
  const controls = new OrbitControls(camera, canvas);

  controls.enableDamping = true;
  controls.target.set(0, 2.8, 0);
  controls.maxPolarAngle = Math.PI / 2.05;
  controls.minDistance = 4;
  controls.maxDistance = 16;

  // World
  const monitor = await createMonitor();
  const screen = monitor.getObjectByName("screen"); //mesh for css3d elemnt


  scene.add(createRoom());
  scene.add(createDesk());
  scene.add(monitor);
  scene.add(createKeyboard());
  scene.add(createMouse());
  // scene.add(createLamp());
  // scene.add(createWindow());


monitor.position.set(-1,2.5, -0.5);

  // Lighting
const ambientLight = new THREE.AmbientLight(
  0x4b5870,
  1
);

scene.add(ambientLight);
// 2. Main moonlight
const moonLight = new THREE.DirectionalLight(
  0xa8c7ff,
  1.2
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


  const monitorLight = new THREE.RectAreaLight(
    0x5fa8d3,
    100,
    3.6,
    1.8
  );

  monitorLight.position.set(0, 4.1, 0.1);
  monitorLight.rotation.x = -Math.PI / 2;
  monitorLight.rotation.y = Math.PI;

  scene.add(monitorLight);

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
  
htmlScreen.position.set(0, -40, 0);

htmlScreen.scale.set(1, 1, 1);

  screen.add(htmlScreen);


  return {
    canvas,
    loadingScreen,
    scene,
    camera,
    renderer,
    cssRenderer,
    controls,
    monitor,
    monitorLight,
    monitorUI,
    htmlScreen,
    moonObject
  };
}

const {
  canvas,
  loadingScreen,
  scene,
  camera,
  renderer,
  cssRenderer,
  controls,
  monitor,
  monitorLight,
  monitorUI,
  moonObject
} = await initialize();

renderer.render(scene, camera);
cssRenderer.render(scene, camera);
requestAnimationFrame(() => {
  setupMoon(monitorUI);
}); //rotating moon indside html element

const clock = new THREE.Clock();
const raycaster = new THREE.Raycaster();
const pointer = new THREE.Vector2();

function handleResize() {
  camera.aspect =
    window.innerWidth / window.innerHeight;

  camera.updateProjectionMatrix();

  renderer.setSize(
    window.innerWidth,
    window.innerHeight
  );

  cssRenderer.setSize(
    window.innerWidth,
    window.innerHeight
  );
}

function handleClick(event) {
  pointer.x =
    (event.clientX / window.innerWidth) * 2 - 1;

  pointer.y =
    -(event.clientY / window.innerHeight) * 2 + 1;

  raycaster.setFromCamera(pointer, camera);

  const hits = raycaster.intersectObject(
    monitor,
    true
  );

  if (hits.length === 0) return;

  camera.position.set(
    monitorCamera.position.x,
    monitorCamera.position.y,
    monitorCamera.position.z
  );

  controls.target.set(
    monitorCamera.target.x,
    monitorCamera.target.y,
    monitorCamera.target.z
  );

  makeVisible(monitorUI);
}

function animate() {
  const elapsedTime = clock.getElapsedTime();
  if(moonObject)
  moonObject.rotateY(0.5);
  controls.update();

  monitorLight.intensity =
    5 + Math.sin(elapsedTime * 0.7) * 0.08;

  renderer.render(scene, camera);
  cssRenderer.render(scene, camera);
}

window.addEventListener("resize", handleResize);
window.addEventListener("click", handleClick);

renderer.setAnimationLoop(animate);

// Remove loading screen
requestAnimationFrame(() => {
  loadingScreen.classList.add("hidden");
});
