import "./monitorUI.css";
import "./project-page.css";
import "./home.css";
import "./footer.css";
import monitorHTML from "./monitorUI.html?raw";
import { projects, iconSvg } from "../../content.js";

const ROMAN_NUMERALS = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI", "XII"];

function toRoman(index) {
  return ROMAN_NUMERALS[index] ?? String(index + 1);
}

export function createMonitorUI() {
  const monitorUI = document.createElement("div");
  monitorUI.classList.add("monitor-ui");
  monitorUI.innerHTML = monitorHTML;

  const grid = monitorUI.querySelector(".projects-grid");
  const scrollContainer = monitorUI.querySelector(".column-3");

  // Render projects dynamically in an alternating checkerboard:
  // Even rows: [ Title Plaque (Roman Numeral) | Clean Image Card ]
  // Odd rows:  [ Clean Image Card | Title Plaque (Roman Numeral) ]
  if (grid) {
    grid.innerHTML = projects
      .map((project, index) => {
        const roman = toRoman(index);
        const plaqueHTML = `
          <button
            type="button"
            class="project-num"
            data-project-index="${index}"
            aria-label="View details for ${project.title}"
          >
            <div class="plaque-top">
              <span class="project-type">${project.type}</span>
              <span class="plaque-roman">${roman}</span>
            </div>
            <div class="plaque-main">
              <h3>${project.title}</h3>
              <p>${project.description}</p>
            </div>
            <span class="plaque-cta">Read More →</span>
          </button>
        `;

        const imageCardHTML = `
          <button
            type="button"
            class="card"
            data-project-index="${index}"
            aria-label="Inspect ${project.title} preview"
          >
            <img src="${project.image}" alt="${project.title} preview" />
            <span class="card-corner-badge" aria-hidden="true">${roman}</span>
          </button>
        `;

        return index % 2 === 0 ? plaqueHTML + imageCardHTML : imageCardHTML + plaqueHTML;
      })
      .join("");
  }

  const items = monitorUI.querySelectorAll(".card, .project-num");

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) entry.target.classList.add("show");
      }
    },
    { root: scrollContainer, threshold: 0.15 }
  );

  items.forEach((item) => observer.observe(item));

  // Pair hover state between the image card and its adjacent title plaque
  items.forEach((item) => {
    const idx = item.dataset.projectIndex;
    item.addEventListener("mouseenter", () => {
      monitorUI
        .querySelectorAll(`[data-project-index="${idx}"]`)
        .forEach((el) => el.classList.add("is-hovered"));
    });
    item.addEventListener("mouseleave", () => {
      monitorUI
        .querySelectorAll(`[data-project-index="${idx}"]`)
        .forEach((el) => el.classList.remove("is-hovered"));
    });
  });

  // ---------------------------------------------------------------------------
  // Slide-in Right Project Detail Sidebar
  // ---------------------------------------------------------------------------
  const sidebar = monitorUI.querySelector(".project-sidebar");
  const sidebarKicker = monitorUI.querySelector(".project-sidebar-kicker");
  const sidebarImg = monitorUI.querySelector(".project-sidebar-img");
  const sidebarTitle = monitorUI.querySelector(".project-sidebar-title");
  const sidebarSubtitle = monitorUI.querySelector(".project-sidebar-subtitle");
  const sidebarTech = monitorUI.querySelector(".project-sidebar-tech");
  const sidebarDetails = monitorUI.querySelector(".project-sidebar-details");
  const sidebarHighlights = monitorUI.querySelector(".project-sidebar-highlights");
  const sidebarLinks = monitorUI.querySelector(".project-sidebar-links");
  const sidebarBody = monitorUI.querySelector(".project-sidebar-body");
  const closeBtn = monitorUI.querySelector(".project-sidebar-close");
  const prevBtn = monitorUI.querySelector(".sidebar-prev-btn");
  const nextBtn = monitorUI.querySelector(".sidebar-next-btn");

  let activeProjectIndex = null;

  function syncActiveGridHighlight() {
    items.forEach((el) => {
      const isMatch =
        activeProjectIndex !== null && Number(el.dataset.projectIndex) === activeProjectIndex;
      el.classList.toggle("is-active", isMatch);
    });
  }

  function openProjectSidebar(index) {
    const project = projects[index];
    if (!project || !sidebar) return;

    activeProjectIndex = index;
    const roman = toRoman(index);

    sidebarKicker.textContent = `DISPATCH ${roman} · ${project.type}`;
    sidebarImg.src = project.image;
    sidebarImg.alt = `${project.title} preview`;
    sidebarTitle.textContent = project.title;
    sidebarSubtitle.textContent = project.description || "";
    sidebarDetails.textContent = project.details || project.description || "";

    if (Array.isArray(project.tech) && project.tech.length > 0) {
      sidebarTech.innerHTML = project.tech
        .map((t) => `<span class="sidebar-tech-pill">${t}</span>`)
        .join("");
      sidebarTech.style.display = "flex";
    } else {
      sidebarTech.innerHTML = "";
      sidebarTech.style.display = "none";
    }

    if (Array.isArray(project.highlights) && project.highlights.length > 0) {
      sidebarHighlights.innerHTML = project.highlights
        .map((h) => `<li>${h}</li>`)
        .join("");
      sidebarHighlights.style.display = "flex";
    } else {
      sidebarHighlights.innerHTML = "";
      sidebarHighlights.style.display = "none";
    }

    const linksHTML = [];
    if (project.liveUrl) {
      linksHTML.push(
        `<a class="sidebar-action-link primary" href="${project.liveUrl}" target="_blank" rel="noopener noreferrer">✦ Live Demo ↗</a>`
      );
    }
    if (project.githubUrl) {
      linksHTML.push(
        `<a class="sidebar-action-link" href="${project.githubUrl}" target="_blank" rel="noopener noreferrer">${iconSvg("github")}<span>Source Code ↗</span></a>`
      );
    }
    if (linksHTML.length === 0 && project.href) {
      linksHTML.push(
        `<a class="sidebar-action-link primary" href="${project.href}" target="_blank" rel="noopener noreferrer">Open Project ↗</a>`
      );
    }
    sidebarLinks.innerHTML = linksHTML.join("");

    if (sidebarBody) sidebarBody.scrollTop = 0;

    sidebar.classList.add("open");
    sidebar.setAttribute("aria-hidden", "false");
    syncActiveGridHighlight();
  }

  function closeProjectSidebar() {
    if (!sidebar) return;
    activeProjectIndex = null;
    sidebar.classList.remove("open");
    sidebar.setAttribute("aria-hidden", "true");
    syncActiveGridHighlight();
  }

  items.forEach((item) => {
    item.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      const idx = Number(item.dataset.projectIndex);
      if (activeProjectIndex === idx && sidebar?.classList.contains("open")) {
        closeProjectSidebar();
      } else {
        openProjectSidebar(idx);
      }
    });
  });

  closeBtn?.addEventListener("click", (e) => {
    e.preventDefault();
    e.stopPropagation();
    closeProjectSidebar();
  });

  prevBtn?.addEventListener("click", (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (activeProjectIndex === null) return;
    const prevIndex = (activeProjectIndex - 1 + projects.length) % projects.length;
    openProjectSidebar(prevIndex);
  });

  nextBtn?.addEventListener("click", (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (activeProjectIndex === null) return;
    const nextIndex = (activeProjectIndex + 1) % projects.length;
    openProjectSidebar(nextIndex);
  });

  // ---------------------------------------------------------------------------
  // Page Navigation (Front Page / Work)
  // ---------------------------------------------------------------------------
  const track = monitorUI.querySelector(".monitor-track");
  const homeBtn = monitorUI.querySelector('a[href="#home"]');
  const projectsBtn = monitorUI.querySelector('a[href="#projects"]');
  const border = monitorUI.querySelector(".hero-outer");
  const midOuterBorder = monitorUI.querySelector(".outer-border-middle");
  const midInnerBorder = monitorUI.querySelector(".inner-border-middle");
  const tabs = monitorUI.querySelectorAll(".tab");

  function setPage(page) {
    const isProjects = page === "projects";
    if (!isProjects) {
      closeProjectSidebar();
    }
    track.style.transform = isProjects ? "translateX(-50%)" : "translateX(0)";
    border.classList.toggle("inactive", isProjects);
    midOuterBorder.classList.toggle("active", isProjects);
    midInnerBorder.classList.toggle("active", isProjects);
    tabs.forEach((t) => t.classList.toggle("active", t === (isProjects ? projectsBtn : homeBtn)));

    window.dispatchEvent(new CustomEvent("monitor:navigate", { detail: { page } }));
  }

  homeBtn.classList.add("active");

  homeBtn.addEventListener("click", (e) => {
    e.preventDefault();
    setPage("home");
  });

  projectsBtn.addEventListener("click", (e) => {
    e.preventDefault();
    setPage("projects");
  });

  const prophetFocusBtn = monitorUI.querySelector(".prophet-focus-btn");
  if (prophetFocusBtn) {
    prophetFocusBtn.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      window.dispatchEvent(new CustomEvent("portfolio:toggle-focus"));
    });
  }

  return monitorUI;
}
