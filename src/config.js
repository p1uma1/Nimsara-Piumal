import * as THREE from "three";

const v = (x, y, z) => new THREE.Vector3(x, y, z);

// Where the camera starts before the intro fly-in.
export const INTRO_START = {
  position: v(-0.988, 3.308, 3.82),
  // Target is the midpoint of the left/right stages (computed at runtime).
};

export const INTRO_DURATION = 2.5; // seconds

const CAMERA_STAGES = {
  desktop: {
    left: { position: v(-2.9907, 3.9327, 3.0621), target: v(-0.9401, 3.394, -0.3298) },
    right: { position: v(1.619, 4.261, 2.622), target: v(-0.78, 3.401, -0.461) },
  },
  mobile: {
    left: { position: v(-2.2, 3.9, 4.5), target: v(-0.9, 3.4, -0.3) },
    right: { position: v(0.8, 3.9, 4.2), target: v(-0.7, 3.4, -0.4) },
  },
};

export const MOBILE_BREAKPOINT = 768;

export function getStageKey() {
  return window.innerWidth < MOBILE_BREAKPOINT ? "mobile" : "desktop";
}

export function getCameraStages() {
  return CAMERA_STAGES[getStageKey()];
}

export const ORBIT_LIMITS = {
  minDistance: 1.2,
  maxDistance: 4.5,
  minPolarAngle: Math.PI / 2.6,
  maxPolarAngle: Math.PI / 2.15,
  dampingFactor: 0.06,
};

// Floating CV letter, placed just right of the monitor so it is visible from both camera stages.
export const CV_LETTER_POSITION = v(0.9, 3.55, 0.3);

// Resolution multiplier for the CSS3D newspaper UI (810x413.26 base layout -> 1944x991.82 px)
// so text, borders and images stay razor-sharp in fullscreen / Focus Screen mode.
export const MONITOR_UI_SCALE = 2.4;
