import Sand2Text from "sand2text";

const EFFECTS = ["default", "wave", "pulse", "blink", "flicker"];

function computeFittedFont(ctx, text, width, height) {
  const safeText = (text || "Sand2Text").trim() || "Sand2Text";
  const maxWidth = Math.max(width * 0.84, 120);
  const maxHeight = Math.max(height * 0.56, 36);
  let size = Math.min(Math.floor(maxHeight), 80);
  const family = '"IBM Plex Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';

  ctx.font = `600 ${size}px ${family}`;
  const measured = ctx.measureText(safeText).width;
  if (measured > maxWidth && measured > 0) {
    size = Math.max(20, Math.floor(size * (maxWidth / measured)));
  }

  return `600 ${size}px ${family}`;
}

export function initSand2TextDemo() {
  const canvas = document.getElementById("sand2text-canvas");
  if (!canvas) return;

  const form = document.getElementById("sand-text-form");
  const input = document.getElementById("sand-text-input");
  const scatterBtn = document.getElementById("sand-scatter-btn");
  const presetBtns = Array.from(document.querySelectorAll("[data-sand-preset]"));
  const effectBtns = Array.from(document.querySelectorAll("[data-sand-effect]"));
  const copyInstallBtn = document.getElementById("copy-sand-install");

  // Bind copy install button regardless of canvas state
  copyInstallBtn?.addEventListener("click", async () => {
    const cmd = copyInstallBtn.dataset.copyCmd || "npm install sand2text";
    try {
      await navigator.clipboard.writeText(cmd);
      copyInstallBtn.textContent = "copied";
      setTimeout(() => {
        copyInstallBtn.textContent = "copy";
      }, 1800);
    } catch {
      // Fallback: select nothing, just fail silently
    }
  });

  // Ensure valid non-zero initial canvas dimensions before instantiating Sand2Text
  const initialWidth = Math.max(canvas.clientWidth || 560, 240);
  const initialHeight = Math.max(canvas.clientHeight || 240, 160);
  canvas.width = initialWidth;
  canvas.height = initialHeight;

  let currentText = input?.value?.trim() || "Sand2Text";
  let isScattered = false;

  const tempCtx = canvas.getContext("2d");
  if (!tempCtx) return;

  const initialFont = computeFittedFont(tempCtx, currentText, initialWidth, initialHeight);

  const sand = new Sand2Text(canvas, {
    font: initialFont,
    gap: 2,
    effect: "default",
  });

  // Wrap resize so font re-fits cleanly and globalAlpha is reset before fillText
  const originalResize = sand.resize.bind(sand);
  sand.resize = () => {
    if (!canvas.clientWidth || !canvas.clientHeight) return;
    sand.context.globalAlpha = 1;
    sand.font = computeFittedFont(
      sand.context,
      currentText,
      canvas.clientWidth,
      canvas.clientHeight
    );
    originalResize();
    if (isScattered) {
      sand.spread();
    }
  };

  function syncPresetUI(text) {
    const normalized = text.trim().toLowerCase();
    presetBtns.forEach((btn) => {
      const active = (btn.dataset.sandPreset || "").toLowerCase() === normalized;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });
  }

  function syncScatterUI(scattered) {
    isScattered = scattered;
    if (!scatterBtn) return;
    scatterBtn.textContent = scattered ? "Reform" : "Scatter";
    scatterBtn.classList.toggle("is-active", scattered);
    scatterBtn.setAttribute("aria-pressed", String(scattered));
  }

  function applyText(rawText) {
    const nextText = (rawText || "").trim().slice(0, 18) || "Sand2Text";
    currentText = nextText;
    if (input && input.value !== nextText) {
      input.value = nextText;
    }
    if (!canvas.width || !canvas.height) return;
    sand.context.globalAlpha = 1;
    sand.font = computeFittedFont(sand.context, currentText, canvas.width, canvas.height);
    sand.setText(currentText);
    syncScatterUI(false);
    syncPresetUI(currentText);
  }

  // Initial morph from scattered sand grains into "Sand2Text"
  requestAnimationFrame(() => {
    applyText(currentText);
  });

  if (document.fonts?.ready) {
    document.fonts.ready.then(() => {
      if (!isScattered) applyText(currentText);
    });
  }

  // Override Sand2Text's window mousemove viewport coordinates with accurate canvas-relative coordinates
  function updatePointer(clientX, clientY) {
    const rect = canvas.getBoundingClientRect();
    const inside =
      clientX >= rect.left &&
      clientX <= rect.right &&
      clientY >= rect.top &&
      clientY <= rect.bottom;
    if (inside) {
      sand.mouse.x = clientX - rect.left;
      sand.mouse.y = clientY - rect.top;
    } else {
      sand.mouse.x = null;
      sand.mouse.y = null;
    }
  }

  window.addEventListener("mousemove", (e) => {
    updatePointer(e.clientX, e.clientY);
  });

  canvas.addEventListener("mouseleave", () => {
    sand.mouse.x = null;
    sand.mouse.y = null;
  });

  canvas.addEventListener(
    "touchstart",
    (e) => {
      const touch = e.touches[0];
      if (touch) updatePointer(touch.clientX, touch.clientY);
    },
    { passive: true }
  );

  canvas.addEventListener(
    "touchmove",
    (e) => {
      const touch = e.touches[0];
      if (touch) updatePointer(touch.clientX, touch.clientY);
    },
    { passive: true }
  );

  canvas.addEventListener(
    "touchend",
    () => {
      sand.mouse.x = null;
      sand.mouse.y = null;
    },
    { passive: true }
  );

  // Form submit to morph custom text
  form?.addEventListener("submit", (e) => {
    e.preventDefault();
    applyText(input?.value || "Sand2Text");
  });

  // Preset buttons
  presetBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const value = btn.dataset.sandPreset;
      if (value) applyText(value);
    });
  });

  // Effect switcher
  effectBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const nextEffect = btn.dataset.sandEffect;
      if (!nextEffect || !EFFECTS.includes(nextEffect)) return;
      sand.context.globalAlpha = 1;
      sand.effect = nextEffect;
      sand.sync();
      effectBtns.forEach((other) => {
        const active = other === btn;
        other.classList.toggle("is-active", active);
        other.setAttribute("aria-pressed", String(active));
      });
    });
  });

  // Scatter / Reform toggle
  scatterBtn?.addEventListener("click", () => {
    if (isScattered) {
      applyText(currentText);
    } else {
      sand.spread();
      syncScatterUI(true);
    }
  });
}
