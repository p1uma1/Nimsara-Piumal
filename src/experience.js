import * as THREE from "three";
import { initialize } from "./init.js";
import { setupMonitorMoons } from "./monitor-screen.js";
import { setCursorHover } from "./cursor.js";
import { getCameraStages, getStageKey, ORBIT_LIMITS } from "./config.js";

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
    monitor,
    monitorUI,
    cvLetter,
    floatingCandles,
  } = await initialize({
    onProgress: (ratio) => {
      progressBar.style.transform = `scaleX(${ratio})`;
    },
  });

  // ---------------------------------------------------------------------------
  // Camera & Focus Controller
  // ---------------------------------------------------------------------------
  let stageKey = getStageKey();
  let stages = getCameraStages();
  let isFocused = false;

  const focusBtn = document.querySelector(".screen-focus-btn");
  const focusBtnLabel = focusBtn?.querySelector(".sf-label");

  function syncFocusButtonUI() {
    if (!focusBtn) return;
    focusBtn.classList.toggle("is-focused", isFocused);
    focusBtn.setAttribute("aria-pressed", String(isFocused));
    focusBtn.setAttribute(
      "aria-label",
      isFocused ? "Exit screen focus" : "Focus on newspaper screen"
    );
    if (focusBtnLabel) {
      focusBtnLabel.textContent = isFocused ? "Exit Focus" : "Focus Screen";
    }
  }

  function getScreenFocusStage() {
    scene.updateMatrixWorld(true);
    const screenMesh = monitor.getObjectByName("screen");
    const target = new THREE.Vector3();
    screenMesh.getWorldPosition(target);

    const quat = new THREE.Quaternion();
    screenMesh.getWorldQuaternion(quat);
    const normal = new THREE.Vector3(0, 0, 1).applyQuaternion(quat).normalize();

    // In PlaneGeometry(810, 413.26), world dimensions:
    const scale = new THREE.Vector3();
    screenMesh.getWorldScale(scale);
    const widthWorld = 810 * scale.x;
    const heightWorld = 413.26 * scale.y;

    const fovRad = (camera.fov * Math.PI) / 180;
    const tanHalfFov = Math.tan(fovRad / 2);

    const distH = heightWorld / (2 * tanHalfFov);
    const distW = widthWorld / (2 * tanHalfFov * camera.aspect);

    // Exact fit so the screen content fills the window
    const dist = Math.max(distH, distW);

    const toCamera = camera.position.clone().sub(target);
    if (normal.dot(toCamera) < 0) normal.negate();

    const position = target.clone().add(normal.multiplyScalar(dist));

    return { position, target };
  }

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

  function flyTo(stage, duration, onComplete) {
    controls.enabled = false;
    tween = {
      fromPosition: camera.position.clone(),
      fromTarget: controls.target.clone(),
      toPosition: stage.position.clone(),
      toTarget: stage.target.clone(),
      elapsed: 0,
      duration: reducedMotion.matches ? 0 : duration,
      onComplete,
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
      const cb = tween.onComplete;
      tween = null;
      if (cb) {
        cb();
      } else {
        controls.enabled = !isFocused;
        if (!isFocused) controls.update();
      }
      if (!isFocused) hint?.classList.add("visible");
    }
    return true;
  }

  function setScreenFocus(focus, duration = 1.1) {
    if (isFocused === focus && !tween) return;
    isFocused = focus;
    document.body.classList.toggle("screen-focused", isFocused);

    if (isFocused) {
      const focusStage = getScreenFocusStage();
      flyTo(focusStage, duration, () => {
        controls.enabled = false;
      });
    } else {
      stages = getCameraStages();
      applyOrbitLimits();
      flyTo(stages.left, duration, () => {
        controls.enabled = true;
        controls.update();
      });
    }

    syncFocusButtonUI();
  }

  function toggleScreenFocus() {
    setScreenFocus(!isFocused);
  }

  const orbitTarget = applyOrbitLimits();
  camera.position.copy(stages.left.position);
  controls.target.copy(orbitTarget);
  camera.lookAt(orbitTarget);
  controls.enabled = true;
  controls.update();
  hint?.classList.add("visible");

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

  function hitTestMonitor(event) {
    const rect = canvas.getBoundingClientRect();
    pointer.set(
      ((event.clientX - rect.left) / rect.width) * 2 - 1,
      -((event.clientY - rect.top) / rect.height) * 2 + 1
    );
    raycaster.setFromCamera(pointer, camera);
    return raycaster.intersectObject(monitor, true).length > 0;
  }

  canvas.addEventListener("click", (event) => {
    // Ignore the click that ends an orbit drag
    if (pointerDown && Math.hypot(event.clientX - pointerDown.x, event.clientY - pointerDown.y) > 6) {
      return;
    }

    if (isFocused) {
      setScreenFocus(false);
      return;
    }

    if (hitTestLetter(event)) {
      cvLetter.open();
      // Open synchronously inside the user gesture so popup blockers allow it
      window.open(cvLetter.url, "_blank", "noopener");
      return;
    }

    if (hitTestMonitor(event)) {
      setScreenFocus(true);
      return;
    }
  });

  // ---------------------------------------------------------------------------
  // Resize
  // ---------------------------------------------------------------------------
  function handleResize() {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
    cssRenderer.setSize(window.innerWidth, window.innerHeight);

    if (isFocused) {
      const focusStage = getScreenFocusStage();
      camera.position.copy(focusStage.position);
      controls.target.copy(focusStage.target);
      camera.lookAt(controls.target);
      return;
    }

    const newKey = getStageKey();
    stages = getCameraStages();
    applyOrbitLimits();

    if (newKey !== stageKey) {
      stageKey = newKey;
      camera.position.copy(stages.left.position);
      controls.target.copy(stages.left.target.clone().lerp(stages.right.target, 0.5));
      controls.update();
    } else if (!tween) {
      controls.update();
    }
  }

  window.addEventListener("resize", handleResize);

  if (focusBtn) {
    focusBtn.addEventListener("click", () => toggleScreenFocus());
  }

  window.addEventListener("portfolio:toggle-focus", () => toggleScreenFocus());
  window.addEventListener("portfolio:focus-screen", () => setScreenFocus(true));
  window.addEventListener("portfolio:exit-focus", () => setScreenFocus(false));

  window.addEventListener("keydown", (event) => {
    if (
      event.target instanceof HTMLInputElement ||
      event.target instanceof HTMLTextAreaElement ||
      event.ctrlKey ||
      event.metaKey ||
      event.altKey
    ) {
      return;
    }
    if (event.key === "Escape" && isFocused) {
      setScreenFocus(false);
      return;
    }
    if (event.key.toLowerCase() === "f") {
      toggleScreenFocus();
    }
  });

  syncFocusButtonUI();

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
    // floatingCandles.update(time);

    renderer.render(scene, camera);
    cssRenderer.render(scene, camera);
  });

  // First frame is rendered; the monitor DOM is now laid out, so its canvases can be measured.
  requestAnimationFrame(() => {
    setupMonitorMoons(monitorUI);
    loadingScreen.classList.add("hidden");
  });
}
