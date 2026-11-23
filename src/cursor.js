// Custom wand cursor + trailing magical aura ring. Disabled on touch / coarse pointers.

const HOVER_SELECTOR = "a, button, .card, .clickable, .tab, .prophet-focus-btn, .screen-focus-btn";
const finePointer = window.matchMedia("(pointer: fine)");

let dot = null;
let ring = null;

export function setCursorHover(value, label = "") {
  ring?.classList.toggle("hover", value);
  dot?.classList.toggle("hover", value);
  if (ring) {
    ring.classList.toggle("with-label", Boolean(value && label));
    ring.dataset.label = value && label ? label : "";
  }
}

export function initCursor() {
  if (!finePointer.matches) return;

  dot = document.querySelector(".cursor-dot");
  ring = document.querySelector(".cursor-ring");
  if (!dot || !ring) return;

  document.documentElement.classList.add("custom-cursor");

  let mouseX = -100;
  let mouseY = -100;
  let ringX = mouseX;
  let ringY = mouseY;
  let lastTime = performance.now();

  window.addEventListener("mousemove", (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    // Align the wand tip (4, 4 in a 36x36 viewBox) with the pointer coordinates
    dot.style.transform = `translate3d(${mouseX - 4}px, ${mouseY - 4}px, 0)`;
  });

  window.addEventListener("mousedown", () => {
    dot.classList.add("casting");
    ring.classList.add("casting");
  });

  window.addEventListener("mouseup", () => {
    dot.classList.remove("casting");
    ring.classList.remove("casting");
  });

  document.addEventListener("mouseover", (e) => {
    if (e.target.closest?.(HOVER_SELECTOR)) setCursorHover(true);
  });

  document.addEventListener("mouseout", (e) => {
    if (e.target.closest?.(HOVER_SELECTOR)) setCursorHover(false);
  });

  const animate = (now) => {
    // Frame-rate independent easing (≈0.15 per frame at 60 fps)
    const k = 1 - Math.pow(0.85, (now - lastTime) / 16.67);
    lastTime = now;

    ringX += (mouseX - ringX) * k;
    ringY += (mouseY - ringY) * k;
    ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)`;

    requestAnimationFrame(animate);
  };

  requestAnimationFrame(animate);
}
