// -----------------------------
// Custom cursor
// -----------------------------

const dot = document.querySelector(".cursor-dot");
const ring = document.querySelector(".cursor-ring");

let mouseX = 0;
let mouseY = 0;

let ringX = 0;
let ringY = 0;

window.addEventListener("mousemove", (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;

  // Dot follows mouse immediately
  dot.style.left = `${mouseX}px`;
  dot.style.top = `${mouseY}px`;
});


// -----------------------------
// Hover effect
// -----------------------------

document.addEventListener("mouseover", (e) => {
  const target = e.target.closest(
    "a, button, .card, .clickable"
  );

  if (target) {
    ring.classList.add("hover");
    dot.classList.add("hover");
  }
});

document.addEventListener("mouseout", (e) => {
  const target = e.target.closest(
    "a, button, .card, .clickable"
  );

  if (target) {
    ring.classList.remove("hover");
    dot.classList.remove("hover");
  }
});


// -----------------------------
// Cursor animation
// -----------------------------

const animateCursor = () => {

  ringX += (mouseX - ringX) * 0.15;
  ringY += (mouseY - ringY) * 0.15;

  ring.style.left = `${ringX}px`;
  ring.style.top = `${ringY}px`;

  requestAnimationFrame(animateCursor);
};


// -----------------------------
// Utility
// -----------------------------

const makeVisible = (element) => {
  element.classList.add("visible");
};


export {
  makeVisible,
  animateCursor
};