import "./monitorUI.css";
import "./project-page.css";
import "./home.css";
import "./footer.css";
import monitorHTML from "./monitorUI.html?raw";

export function createMonitorUI() {
  const monitorUI = document.createElement("div");
  monitorUI.classList.add("monitor-ui");
  monitorUI.innerHTML = monitorHTML;

  const scrollContainer = monitorUI.querySelector(".column-3");
  const items = monitorUI.querySelectorAll(".card, .project-num");

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) entry.target.classList.add("show");
      }
    },
    { root: scrollContainer, threshold: 0.2 }
  );

  items.forEach((item) => observer.observe(item));

  const track = monitorUI.querySelector(".monitor-track");
  const homeBtn = monitorUI.querySelector('a[href="#home"]');
  const projectsBtn = monitorUI.querySelector('a[href="#projects"]');
  const border = monitorUI.querySelector(".hero-outer");
  const midOuterBorder = monitorUI.querySelector(".outer-border-middle");
  const midInnerBorder = monitorUI.querySelector(".inner-border-middle");
  const tabs = monitorUI.querySelectorAll(".tab");

  function setPage(page) {
    const isProjects = page === "projects";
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
