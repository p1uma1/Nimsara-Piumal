import "./styles/main.css";
import { profile, projects } from "./data/portfolio.js";
import { esc, renderPageHtml } from "./render.js";
import { initSand2TextDemo } from "./sand2textDemo.js";

const storyPhotos = {
  hero: profile.heroPhoto,
  intern: profile.internPhoto,
  campus: profile.campusPhoto,
};

function mount() {
  const app = document.getElementById("app");
  if (!app) return;
  // In production builds, #app is pre-rendered at build time for SEO.
  // In dev mode (or if empty), render on the client.
  if (!app.hasChildNodes()) {
    app.innerHTML = renderPageHtml();
  }
}

function bindEvents() {
  const modal = document.getElementById("project-modal");
  const modalYear = document.getElementById("modal-year");
  const modalImgWrap = document.getElementById("modal-img-wrap");
  const modalImg = document.getElementById("modal-img");
  const modalTitle = document.getElementById("modal-title");
  const modalDesc = document.getElementById("modal-desc");
  const modalList = document.getElementById("modal-list");
  const modalTech = document.getElementById("modal-tech");
  const modalLink = document.getElementById("modal-link");
  const modalBody = document.getElementById("modal-body");

  const lightbox = document.getElementById("photo-lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxCaption = document.getElementById("lightbox-caption");

  // Mobile sidebar drawer
  const drawer = document.getElementById("mobile-drawer");
  const drawerBackdrop = document.getElementById("drawer-backdrop");
  const menuOpenBtn = document.getElementById("menu-open");
  const menuCloseBtn = document.getElementById("menu-close");

  function setDrawer(open) {
    if (!drawer || !drawerBackdrop || !menuOpenBtn) return;
    drawer.classList.toggle("is-open", open);
    drawer.setAttribute("aria-hidden", String(!open));
    menuOpenBtn.setAttribute("aria-expanded", String(open));
    drawerBackdrop.hidden = !open;
    document.body.classList.toggle("drawer-open", open);
    if (open) {
      menuCloseBtn?.focus();
    } else {
      menuOpenBtn.focus();
    }
  }

  menuOpenBtn?.addEventListener("click", () => setDrawer(true));
  menuCloseBtn?.addEventListener("click", () => setDrawer(false));
  drawerBackdrop?.addEventListener("click", () => setDrawer(false));
  drawer?.querySelectorAll("[data-drawer-link]").forEach((link) => {
    link.addEventListener("click", () => setDrawer(false));
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && drawer?.classList.contains("is-open")) {
      setDrawer(false);
    }
  });

  document.addEventListener("click", (e) => {
    const projectBtn = e.target.closest("[data-open-project]");
    if (projectBtn && modal) {
      const project = projects.find((p) => p.id === projectBtn.dataset.openProject);
      if (!project) return;

      modalYear.textContent = project.year;
      modalTitle.textContent = project.title;
      modalDesc.textContent = project.details;
      modalList.innerHTML = project.highlights.map((h) => `<li>${esc(h)}</li>`).join("");
      modalTech.textContent = project.tech.join(" · ");
      const links = [project.link, project.secondaryLink].filter(Boolean);
      modalLink.innerHTML = links
        .map(
          (l) =>
            `<a class="ul-link" href="${l.href}" target="_blank" rel="noopener noreferrer">${esc(l.label)}</a>`
        )
        .join(" · ");

      if (project.image) {
        modalImg.src = project.image;
        modalImg.alt = `${project.title} screenshot`;
        modalImgWrap.hidden = false;
      } else {
        modalImg.src = "";
        modalImgWrap.hidden = true;
      }

      if (modalBody) modalBody.scrollTop = 0;
      modal.showModal();
      return;
    }

    const photoBtn = e.target.closest("[data-photo-key]");
    if (photoBtn && lightbox) {
      const photo = storyPhotos[photoBtn.dataset.photoKey];
      if (!photo) return;
      lightboxImg.src = photo.src;
      lightboxImg.alt = photo.alt;
      lightboxCaption.textContent = photo.alt;
      lightbox.showModal();
    }
  });

  document.getElementById("modal-close")?.addEventListener("click", () => modal?.close());
  modal?.addEventListener("click", (e) => {
    if (e.target === modal) modal.close();
  });

  document.getElementById("lightbox-close")?.addEventListener("click", () => lightbox?.close());
  lightbox?.addEventListener("click", (e) => {
    if (e.target === lightbox) lightbox.close();
  });

  const copyBtn = document.getElementById("copy-email");
  copyBtn?.addEventListener("click", async () => {
    const email = copyBtn.dataset.email;
    if (!email) return;
    try {
      await navigator.clipboard.writeText(email);
      copyBtn.textContent = "copied";
      setTimeout(() => {
        copyBtn.textContent = "copy";
      }, 1800);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  });
}

mount();
bindEvents();
initSand2TextDemo();
