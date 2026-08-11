// components/MonitorUI.js

import "./monitorUI.css";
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

    return monitorUI;
}