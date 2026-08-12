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

function animate() {
  const elapsedTime = clock.getElapsedTime();
 
  moon.rotateY(0.01);
moon.rotateX(-0.005);
  controls.update();

  renderer.render(scene, camera);
  cssRenderer.render(scene, camera);
  // console.log("camera position",camera.position)
  // console.log("camera rotation",camera.rotation)
  // console.log("controlls target",controls.target)
}

window.addEventListener("resize", handleResize);
// window.addEventListener("click", handleClick);

renderer.setAnimationLoop(animate);

// Remove loading screen
requestAnimationFrame(() => {
  loadingScreen.classList.add("hidden");
});
