import * as THREE from "three";
import { loadModel } from "./loaders.js";

export async function createMonitor() {
  const monitor = await loadModel("/models/office_monitor__workstation_monitor.glb", {
    shadows: true,
  });
  monitor.name = "Monitor";

  monitor.position.set(-1, 2.5, -0.5);
  monitor.scale.setScalar(0.0038);
  monitor.rotateY(-Math.PI / 2);

  // Plane the CSS3D monitor UI is attached to (same pixel size as .monitor-ui: 810 x 413.26).
  const screen = new THREE.Mesh(
    new THREE.PlaneGeometry(810, 413.26),
    new THREE.MeshBasicMaterial({ color: 0x000000, side: THREE.DoubleSide })
  );
  screen.name = "screen";
  screen.position.set(102, 283, -25);
  screen.rotation.y = Math.PI / 2;

  monitor.add(screen);

  return monitor;
}
