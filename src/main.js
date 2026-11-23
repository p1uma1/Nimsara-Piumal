import "./style.css";
import { initCursor } from "./cursor.js";
import { renderFallback } from "./fallback.js";

function isWebGLAvailable() {
  try {
    const canvas = document.createElement("canvas");
    return !!(window.WebGL2RenderingContext && canvas.getContext("webgl2"));
  } catch {
    return false;
  }
}

// Resolves once the device is in landscape (the 3D scene isn't loaded on portrait phones until rotated).
function whenLandscape() {
  const portrait = window.matchMedia("(orientation: portrait)");
  if (!portrait.matches) return Promise.resolve();

  return new Promise((resolve) => {
    const onChange = (event) => {
      if (!event.matches) {
        portrait.removeEventListener("change", onChange);
        resolve();
      }
    };
    portrait.addEventListener("change", onChange);
  });
}

async function main() {
  document.body.classList.add("ready");
  initCursor();
  renderFallback(document.querySelector(".fallback"));

  if (!isWebGLAvailable()) {
    document.body.classList.add("no-webgl");
    return;
  }

  await whenLandscape();

  // three.js is only downloaded when the 3D experience is actually needed
  const { startExperience } = await import("./experience.js");

  try {
    await startExperience();
  } catch (error) {
    console.error("Failed to start 3D experience", error);
    document.body.classList.add("no-webgl");
  }
}

main();
