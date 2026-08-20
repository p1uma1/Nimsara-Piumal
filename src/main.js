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
  d: false,
  a: false,
};

const cameraStagesDesktop = [
  {
    position: new THREE.Vector3(
      -3.018,
      3.927,
      3.047
    ),
    target: new THREE.Vector3(
      -0.941,
      3.394,
      -0.329
    )
  },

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

let currentStage = 0;

let targetPosition =
  cameraStages[currentStage].position.clone();

let targetLookAt =
  cameraStages[currentStage].target.clone();


function setCameraStage(stage) {
  currentStage = stage;

  targetPosition.copy(
    cameraStages[currentStage].position
  );

  targetLookAt.copy(
    cameraStages[currentStage].target
  );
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

  targetPosition.copy(
    cameraStages[currentStage].position
  );

  targetLookAt.copy(
    cameraStages[currentStage].target
  );
}

// function handleClick(event) {
//   pointer.x =
//     (event.clientX / window.innerWidth) * 2 - 1;

//   pointer.y =
//     -(event.clientY / window.innerHeight) * 2 + 1;

//   raycaster.setFromCamera(pointer, camera);

//   const hits = raycaster.intersectObject(
//     monitor,
//     true
//   );

//   if (hits.length === 0) return;

//   camera.position.set(
//     monitorCamera.position.x,
//     monitorCamera.position.y,
//     monitorCamera.position.z
//   );

//   controls.target.set(
//     monitorCamera.target.x,
//     monitorCamera.target.y,
//     monitorCamera.target.z
//   );

//   makeVisible(monitorUI);
// }
const startPosition = camera.position.clone();

const startLookAt = controls.target.clone();


controls.enabled = false;
controls.enableZoom = false;
renderer.domElement.addEventListener(
  "wheel",
  (event) => {
    event.preventDefault();
  },
  { passive: false }
);
function animate() {
  if (keysPressed.d) {
    if (
      camera.position.distanceTo(targetPosition) < 0.03 &&
      currentStage < cameraStages.length - 1
    ) {
      setCameraStage(currentStage + 1);
    }
    console.log("distance ", camera.position.distanceTo(targetPosition))
    camera.position.lerp(targetPosition, 0.03);
    controls.target.lerp(targetLookAt, 0.03);
    controls.update();
  }

  if (keysPressed.a) {
    if (currentStage > 0 && camera.position.distanceTo(cameraStages[currentStage - 1].position) < 0.03)
      setCameraStage(currentStage - 1);
    if (currentStage > 0) {
      camera.position.lerp(cameraStages[currentStage - 1].position, 0.03);
      controls.target.lerp(cameraStages[currentStage - 1].target, 0.03);
      controls.update();
    }
  }
  moon.rotateY(0.006);
  moon.rotateX(-0.005);
  renderer.render(scene, camera);
  cssRenderer.render(scene, camera);
}


window.addEventListener("resize", handleResize);
// window.addEventListener("click", handleClick);
renderer.setAnimationLoop(animate);
// Remove loading screen
requestAnimationFrame(() => {
  loadingScreen.classList.add("hidden");
});






