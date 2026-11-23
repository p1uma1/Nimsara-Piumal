import * as THREE from "three";

// Small rotating moons rendered inside the monitor UI (two separate canvases).

const SUN_DURATION = 1; // seconds
const SUN_RADIUS = Math.hypot(4, 2);
const SUN_HOME_ANGLE = Math.PI - Math.atan2(2, 4); // light at (-4, 0, -2)
const SUN_PROJECTS_ANGLE = Math.atan2(2, 4); // light at ( 4, 0, -2)
const MOON_SPIN = 0.24; // rad / s
const PAGE_TRANSITION = 1.6; // seconds, matches .monitor-track transition

const easeInOut = (t) => t * t * (3 - 2 * t);

const textureLoader = new THREE.TextureLoader();
let moonTextures = null;

function getMoonTextures() {
  moonTextures ??= {
    map: textureLoader.load("/moon.jpg"),
    bump: textureLoader.load("/moon_bump.jpg"),
  };
  return moonTextures;
}

function setSunAngle(light, angle) {
  light.position.set(Math.cos(angle) * SUN_RADIUS, 0, -Math.sin(angle) * SUN_RADIUS);
}

function createMoonView(container, canvas, { antialias, bumpScale, alignLeft = false, sunAngle }) {
  const width = container.clientWidth;
  const height = container.clientHeight;

  const renderer = new THREE.WebGLRenderer({ canvas, antialias });
  renderer.setClearColor(0xae9d5c, 0x38 / 255);
  renderer.setSize(width, height, false);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

  const viewHeight = 1;
  const viewWidth = viewHeight * (width / height);
  const camera = new THREE.OrthographicCamera(
    -viewWidth / 2,
    viewWidth / 2,
    viewHeight / 2,
    -viewHeight / 2,
    0.1,
    100
  );
  camera.position.z = 5;

  const { map, bump } = getMoonTextures();
  const sphere = new THREE.Mesh(
    new THREE.SphereGeometry(viewHeight / 2, 64, 64),
    new THREE.MeshStandardMaterial({
      map,
      bumpMap: bump,
      bumpScale,
      color: 0xf7e2bd, // Warm antique parchment / gold tint
      roughness: 0.9,
      metalness: 0.04,
    })
  );

  // Left moon is cut in half by the left edge of its container
  if (alignLeft) sphere.position.x = -viewWidth / 2;

  // Warm sunlight and amber ambient fill matching The Daily Prophet
  const light = new THREE.DirectionalLight(0xffeed4, 6.2);
  setSunAngle(light, sunAngle);

  const scene = new THREE.Scene();
  
  scene.add(sphere, light, new THREE.AmbientLight(0xd49b55, 0.6));

  return { renderer, scene, camera, sphere, light };
}

export function setupMonitorMoons(root) {
  const left = createMoonView(root.querySelector(".canvas-container"), root.querySelector(".monitor-canvas"), {
    antialias: true,
    bumpScale: 0.1,
    alignLeft: true,
    sunAngle: SUN_PROJECTS_ANGLE, // lit from the right
  });
  

  const middle = createMoonView(
    root.querySelector(".middle-canvas-container"),
    root.querySelector(".monitor-canvas-middle"),
    { antialias: false, bumpScale: 0.02, sunAngle: SUN_HOME_ANGLE }
  );

  // Sun sweeps around the middle moon when switching pages.
  let page = "home";
  let pageChangedAt = -Infinity;
  let sunAngle = SUN_HOME_ANGLE;
  let sunTween = null;

  window.addEventListener("monitor:navigate", ({ detail }) => {
    if (detail.page === page) return;
    page = detail.page;
    pageChangedAt = performance.now() / 1000;
    sunTween = {
      from: sunAngle,
      to: page === "projects" ? SUN_PROJECTS_ANGLE : SUN_HOME_ANGLE,
      elapsed: 0,
    };
  });

  let lastTime = null;

  function tick(now) {
    requestAnimationFrame(tick);

    const time = now / 1000;
    const delta = lastTime === null ? 0 : Math.min(time - lastTime, 0.1);
    lastTime = time;

    if (sunTween) {
      sunTween.elapsed += delta;
      const t = Math.min(sunTween.elapsed / SUN_DURATION, 1);
      sunAngle = THREE.MathUtils.lerp(sunTween.from, sunTween.to, easeInOut(t));
      setSunAngle(middle.light, sunAngle);
      if (t >= 1) sunTween = null;
    }

    middle.sphere.rotateY(MOON_SPIN * delta);
    middle.renderer.render(middle.scene, middle.camera);

    // The left moon lives on the home page; skip it once the projects page has slid in.
    const leftVisible = page === "home" || time - pageChangedAt < PAGE_TRANSITION;
    if (leftVisible) {
      left.sphere.rotateY(MOON_SPIN * delta);
      left.renderer.render(left.scene, left.camera);
    }
  }

  requestAnimationFrame(tick);
}
