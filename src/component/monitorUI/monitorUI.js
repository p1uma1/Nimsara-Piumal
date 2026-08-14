// components/MonitorUI.js

import "./monitorUI.css";
import "./project-page.css";
import "./home.css";
import "./footer.css"
import monitorHTML from "./monitorUI.html?raw";

export function createMonitorUI() {
    const app = document.querySelector("#app");

    const monitorUI = document.createElement("div");
    monitorUI.classList.add("monitor-ui");

    // app.appendChild(monitorUI);


    monitorUI.innerHTML = monitorHTML;
    const scrollContainer = monitorUI.querySelector(".column-3");

    const items = monitorUI.querySelectorAll(
        ".project, .project-num"
    );

    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("show");
                }
            });
        },
        {
            root: scrollContainer,
            threshold: 0.2
        }
    );

    items.forEach((item) => observer.observe(item));

    const track = monitorUI.querySelector(".monitor-track");

    const homeBtn = monitorUI.querySelector('a[href="#home"]');
    const projectsBtn = monitorUI.querySelector('a[href="#projects"]');
    const border = monitorUI.querySelector(".hero-outer");
    const midOuterBorder = monitorUI.querySelector(".outer-border-middle");
    const midInnerBorder = monitorUI.querySelector(".inner-border-middle");

    homeBtn.addEventListener("click", () => {
        track.style.transform = "translateX(0)";
        border.classList.remove("inactive");
        midOuterBorder.classList.remove("active");
        midInnerBorder.classList.remove("active");
        window.dispatchEvent(
            new CustomEvent("monitor:navigate", {
                detail: {
                    page: "home"
                }
            })
        );
    });

    projectsBtn.addEventListener("click", () => {
        track.style.transform = "translateX(-50%)";
        border.classList.add("inactive");
        midOuterBorder.classList.add("active");
        midInnerBorder.classList.add("active");
        window.dispatchEvent(
            new CustomEvent("monitor:navigate", {
                detail: {
                    page: "projects"
                }
            })
        );
    });



    const tabs = monitorUI.querySelectorAll(".tab");
    tabs[0].classList.add("active"); //tab[0] is HOME

    tabs.forEach(tab => {
        tab.addEventListener("click", () => {
            tabs.forEach(t => t.classList.remove("active"));
            tab.classList.add("active");
        });
    });

    const cards = monitorUI.querySelectorAll(".card");
    const column_4 = monitorUI.querySelector(".column-4")
    const expandButton = column_4.querySelector(".expand-button")
    const closeButton = column_4.querySelector("button");

    cards.forEach((card,index) => {
        card.addEventListener("click", () => {
            column_4.classList.add("expanded");
            expandButton.classList.add("hidden");
            closeButton.classList.remove("hidden");
        });
    });

    closeButton.addEventListener("click",()=>{
        closeButton.classList.add("hidden");
        expandButton.classList.remove("hidden");
        column_4.classList.remove("expanded");
    })

    //mouse pointer logic here
const dot = monitorUI.querySelector(".cursor-dot");
const ring = monitorUI.querySelector(".cursor-ring");

monitorUI.addEventListener("mousemove", (e) => {
  dot.style.left = `${e.clientX}px`;
  dot.style.top = `${e.clientY}px`;

  ring.style.left = `${e.clientX}px`;
  ring.style.top = `${e.clientY}px`;
});

let mouseX = 0;
let mouseY = 0;

let ringX = 0;
let ringY = 0;

monitorUI.addEventListener("mousemove", (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;

  dot.style.left = `${mouseX}px`;
  dot.style.top = `${mouseY}px`;
});

function animateCursor() {
  ringX += (mouseX - ringX) * 0.15;
  ringY += (mouseY - ringY) * 0.15;

  ring.style.left = `${ringX}px`;
  ring.style.top = `${ringY}px`;

  requestAnimationFrame(animateCursor);
}

 animateCursor();
    return monitorUI;
}