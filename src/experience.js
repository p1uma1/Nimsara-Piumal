import * as THREE from "three";
import { initialize } from "./init.js";
import { setupMonitorMoons } from "./monitor-screen.js";
import { setCursorHover } from "./cursor.js";
import { getCameraStages, getStageKey, INTRO_DURATION, ORBIT_LIMITS } from "./config.js";

const easeInOutCubic = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const fallbackMode = window.matchMedia("(orientation: portrait)");

export async function startExperience() {
  const loadingScreen = document.querySelector(".loading-screen");
  const progressBar = loadingScreen.querySelector(".loading-bar span");
  const hint = document.querySelector(".interaction-hint");

  const {
    canvas,
    scene,
    camera,
    renderer,
    cssRenderer,
    controls,
    monitorUI,
    cvLetter,
    floatingCandles,
  } = await initialize({
    onProgress: (ratio) => {
      progressBar.style.transform = `scaleX(${ratio})`;
    },
  });

  // ---------------------------------------------------------------------------
  // Camera
  // ---------------------------------------------------------------------------
  let stageKey = getStageKey();
  let stages = getCameraStages();

  function applyOrbitLimits() {
    const orbitTarget = stages.left.target.clone().lerp(stages.right.target, 0.5);
    const azimuthOf = (position) => {
      const offset = position.clone().sub(orbitTarget);
      return Math.atan2(offset.x, offset.z);
    };
    const leftAngle = azimuthOf(stages.left.position);
    const rightAngle = azimuthOf(stages.right.position);

    Object.assign(controls, {
      enableDamping: true,
      dampingFactor: ORBIT_LIMITS.dampingFactor,
      enableZoom: true,
      enablePan: false,
      enableRotate: true,
      minDistance: ORBIT_LIMITS.minDistance,
      maxDistance: ORBIT_LIMITS.maxDistance,
      minPolarAngle: ORBIT_LIMITS.minPolarAngle,
      maxPolarAngle: ORBIT_LIMITS.maxPolarAngle,
      minAzimuthAngle: Math.min(leftAngle, rightAngle),
      maxAzimuthAngle: Math.max(leftAngle, rightAngle),
    });

    return orbitTarget;
  }

  // Time-based camera tween (frame-rate independent)
  let tween = null;

  function flyTo(stage, duration) {
    controls.enabled = false;
    tween = {
      fromPosition: camera.position.clone(),
      fromTarget: controls.target.clone(),
      toPosition: stage.position.clone(),
      toTarget: stage.target.clone(),
      elapsed: 0,
      duration: reducedMotion.matches ? 0 : duration,
    };
  }

  function updateTween(delta) {
    if (!tween) return false;

    tween.elapsed += delta;
    const t = tween.duration > 0 ? Math.min(tween.elapsed / tween.duration, 1) : 1;
    const k = easeInOutCubic(t);

    camera.position.lerpVectors(tween.fromPosition, tween.toPosition, k);
    controls.target.lerpVectors(tween.fromTarget, tween.toTarget, k);
    camera.lookAt(controls.target);

    if (t >= 1) {
      tween = null;
      controls.enabled = true;
      controls.update();
      hint?.classList.add("visible");
    }
    return true;
  }

  const orbitTarget = applyOrbitLimits();
  controls.target.copy(orbitTarget);
  camera.lookAt(orbitTarget);
  flyTo(stages.left, INTRO_DURATION);

  // ---------------------------------------------------------------------------
  // CV letter interaction (hover, click / tap)
  // ---------------------------------------------------------------------------
  const raycaster = new THREE.Raycaster();
  const pointer = new THREE.Vector2();
  let pointerDown = null;
  let letterHovered = false;

  function hitTestLetter(event) {
    const rect = canvas.getBoundingClientRect();
    pointer.set(
      ((event.clientX - rect.left) / rect.width) * 2 - 1,
      -((event.clientY - rect.top) / rect.height) * 2 + 1
    );
    raycaster.setFromCamera(pointer, camera);
    return raycaster.intersectObject(cvLetter.hitArea, false)[0] ?? null;
  }

  function updateLetterHover(hit) {
    const isHovered = Boolean(hit);
    cvLetter.setHovered(isHovered, hit?.point);
    if (isHovered !== letterHovered) {
      letterHovered = isHovered;
      setCursorHover(isHovered, isHovered ? "OPEN CV" : "");
    }
  }

  canvas.addEventListener("pointerdown", (event) => {
    pointerDown = { x: event.clientX, y: event.clientY };
    hint?.classList.remove("visible");
  });

  canvas.addEventListener("pointermove", (event) => {
    if (event.pointerType !== "mouse") return;
    updateLetterHover(hitTestLetter(event));
  });

  canvas.addEventListener("pointerleave", () => updateLetterHover(null));

  canvas.addEventListener("click", (event) => {
    // Ignore the click that ends an orbit drag
    if (pointerDown && Math.hypot(event.clientX - pointerDown.x, event.clientY - pointerDown.y) > 6) {
      return;
    }
    if (!hitTestLetter(event)) return;

    cvLetter.open();
    // Open synchronously inside the user gesture so popup blockers allow it
    window.open(cvLetter.url, "_blank", "noopener");
  });

  // ---------------------------------------------------------------------------
  // Resize
  // ---------------------------------------------------------------------------
  function handleResize() {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
    cssRenderer.setSize(window.innerWidth, window.innerHeight);

    const newKey = getStageKey();
    stages = getCameraStages();
    applyOrbitLimits();

    if (newKey !== stageKey) {
      stageKey = newKey;
      flyTo(stages.left, 1.2);
    } else if (!tween) {
      controls.update();
    }
  }

  window.addEventListener("resize", handleResize);

  // ---------------------------------------------------------------------------
  // Render loop
  // ---------------------------------------------------------------------------
  let lastTime = null;

  renderer.setAnimationLoop((now) => {
    const time = now / 1000;
    const delta = lastTime === null ? 0 : Math.min(time - lastTime, 0.1);
    lastTime = time;

    // The 2D fallback covers the screen in portrait; don't burn the GPU behind it
    if (fallbackMode.matches) return;

    if (!updateTween(delta)) controls.update(delta);

    cvLetter.update(time, delta, camera);
    floatingCandles.update(time);

    renderer.render(scene, camera);
    cssRenderer.render(scene, camera);
  });

  // First frame is rendered; the monitor DOM is now laid out, so its canvases can be measured.
  requestAnimationFrame(() => {
    setupMonitorMoons(monitorUI);
    loadingScreen.classList.add("hidden");
  });
}
