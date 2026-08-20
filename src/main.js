import "./style.css";
import { makeVisible } from "./assets/utils.js";
import { initialize } from "./init.js";
import { setupLeftMoon, setupMiddleMoon } from "./monitor-screen.js";
import * as THREE from "three";

const {
  canvas,
  loadingScreen,
  scene,
  camera,
  renderer,
  cssRenderer,
  controls,
  monitor,
  monitorUI,
  moon,
  monitorCamera
} = await initialize();


// Object to track active keys
const keysPressed = {
  w: false,
  s: false,
  d: false,
  a: false,
};

const cameraStagesDesktop = [

  //left
  {
    position: new THREE.Vector3(
      // -3.018,
      // 3.927,
      // 3.047
      -2.990743038626614,  3.9326763930969384,  3.0620807490781004
    ),
    target: new THREE.Vector3(
      // -0.941,
      // 3.394,
      // -0.329

      -0.9400688694095909,  3.3940404839374687,  -0.3297634114148341
    )
  },
  //right
  {
    position: new THREE.Vector3(
      1.619,
      4.261,
      2.622
    ),
    target: new THREE.Vector3(
      -0.780,
      3.401,
      -0.461
    )
  }
];

const cameraStagesMobile = [
  //left view
  {
    position: new THREE.Vector3(
      -2.2,
      4.1,
      4.5
    ),
    target: new THREE.Vector3(
      -0.9,
      3.4,
      -0.3
    )
  },
  //right view
  {
    position: new THREE.Vector3(
      0.8,
      4.5,
      4.2
    ),
    target: new THREE.Vector3(
      -0.7,
      3.4,
      -0.4
    )
  }
];

function getCameraStages() {
  if (window.innerWidth < 768) {
    return cameraStagesMobile;
  }

  return cameraStagesDesktop;
}

let cameraStages = getCameraStages();

const leftTargetPosition =
  cameraStages[0].position.clone();

const leftTargetLookAt =
  cameraStages[0].target.clone();

const rightTargetPosition =
  cameraStages[1].position.clone();

const rightTargetLookAt =
  cameraStages[1].target.clone();

const screen = monitor.getObjectByName("screen");

const zoomTargetPosition = new THREE.Vector3();
const zoomTargetLookAt = new THREE.Vector3();

function calculateMonitorZoomTarget() {
  // Make sure all world matrices are updated
  scene.updateMatrixWorld(true);

  // Center of screen in WORLD coordinates
  screen.getWorldPosition(zoomTargetLookAt);

  // Get screen's world rotation
  const screenQuaternion = new THREE.Quaternion();
  screen.getWorldQuaternion(screenQuaternion);

  // PlaneGeometry faces local +Z
  const screenNormal = new THREE.Vector3(0, 0, 1)
    .applyQuaternion(screenQuaternion)
    .normalize();

  // Make sure we're using the side facing the current camera
  const screenToCamera = camera.position
    .clone()
    .sub(zoomTargetLookAt);

  if (screenNormal.dot(screenToCamera) < 0) {
    screenNormal.negate();
  }

  // Position camera in front of screen
  zoomTargetPosition
    .copy(zoomTargetLookAt)
    .add(screenNormal.multiplyScalar(0.0115));
}

calculateMonitorZoomTarget();

function initializeCamera() {

}
// Listen for key presses
window.addEventListener('keydown', (event) => {
  const key = event.key.toLowerCase();
  if (key in keysPressed) {
    keysPressed[key] = true;
  }
});

// Listen for key releases
window.addEventListener('keyup', (event) => {
  const key = event.key.toLowerCase();
  if (key in keysPressed) {
    keysPressed[key] = false;
  }
});
//mouse pointer logic here
const dot = document.querySelector(".cursor-dot");
const ring = document.querySelector(".cursor-ring");

window.addEventListener("mousemove", (e) => {
  dot.style.left = `${e.clientX}px`;
  dot.style.top = `${e.clientY}px`;

  ring.style.left = `${e.clientX}px`;
  ring.style.top = `${e.clientY}px`;
});

let mouseX = 0;
let mouseY = 0;

let ringX = 0;
let ringY = 0;

window.addEventListener("mousemove", (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;

  dot.style.left = `${mouseX}px`;
  dot.style.top = `${mouseY}px`;
});

function animateCursor() {
  ringX += (mouseX - ringX) * 0.15;
  ringY += (mouseY - ringY) * 0.15;

  ring.style.left = `${ringX}px`;
  ring.style.top = `${ringY}px`;

  requestAnimationFrame(animateCursor);
}

animateCursor();

renderer.render(scene, camera);
cssRenderer.render(scene, camera);
requestAnimationFrame(() => {
  setupLeftMoon(monitorUI);
  setupMiddleMoon(monitorUI);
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

  cameraStages = getCameraStages();

  leftTargetPosition.copy(
    cameraStages[0].position
  );

  leftTargetLookAt.copy(
    cameraStages[0].target
  );

  rightTargetPosition.copy(
    cameraStages[1].position
  );

  rightTargetLookAt.copy(
    cameraStages[1].target
  );
}

const startPosition = camera.position.clone();

const startLookAt = controls.target.clone();


controls.enabled = false;
controls.enableZoom = false;
// renderer.domElement.addEventListener(
//   "wheel",
//   (event) => {
//     event.preventDefault();
//   },
//   { passive: false }
// );

function firstAnimationLoop() {

  camera.position.lerp(leftTargetPosition, 0.03);
  controls.target.lerp(leftTargetLookAt, 0.03);
  controls.update();

  moon.rotateY(0.006);
  moon.rotateX(-0.005);
  renderer.render(scene, camera);
  cssRenderer.render(scene, camera);
}

const zoomDirection = new THREE.Vector3();

function secondAnimationLoop() {

  // W = move forward
  if (keysPressed.w) {
  camera.position.lerp(
    zoomTargetPosition,
    0.05
  );

  controls.target.lerp(
    zoomTargetLookAt,
    0.05
  );
}

  // A = left camera
  if (keysPressed.a) {

    camera.position.lerp(
      leftTargetPosition,
      0.03
    );

    controls.target.lerp(
      leftTargetLookAt,
      0.03
    );

  }

  // D = right camera
  else if (keysPressed.d) {

    camera.position.lerp(
      rightTargetPosition,
      0.03
    );

    controls.target.lerp(
      rightTargetLookAt,
      0.03
    );
  }

   else if (keysPressed.s) {

    console.log("position : ",camera.position,"\ntarget: ",controls.target)
  }

  controls.update();

  moon.rotateY(0.006);
  moon.rotateX(-0.005);

  renderer.render(scene, camera);
  cssRenderer.render(scene, camera);
}


window.addEventListener("resize", handleResize);
// window.addEventListener("click", handleClick);

// 1. Start the first loop
renderer.setAnimationLoop(firstAnimationLoop);

// 2. Schedule the destruction and switch after 5 seconds (5000ms)
setTimeout(() => {
  // Stop the current loop completely
  renderer.setAnimationLoop(null);

  // 3. Start your second callback loop
  renderer.setAnimationLoop(secondAnimationLoop);
}, 5000);
// Remove loading screen
requestAnimationFrame(() => {
  loadingScreen.classList.add("hidden");
});






