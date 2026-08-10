// components/MonitorUI.js

import "./monitorUI.css";
import monitorHTML from "./monitorUI.html?raw";

export function createMonitorUI() {
    const app = document.querySelector("#app");

    const monitorUI = document.createElement("div");
    monitorUI.classList.add("monitor-ui");

    // app.appendChild(monitorUI);


    monitorUI.innerHTML = monitorHTML

    return monitorUI;
}