import * as THREE from "three";

// Hogwarts Great Hall–inspired floating candles hovering above the wizard desk,
// with gently flickering warm flames and candlelight.

// const CANDLE_SPECS = [
//   { pos: [-2.35, 4.85, 0.35], height: 0.42, phase: 0.0, light: true },
//   { pos: [-1.45, 5.15, 0.15], height: 0.36, phase: 1.4, light: false },
//   { pos: [-0.25, 4.95, 0.45], height: 0.48, phase: 2.6, light: true },
//   { pos: [0.85, 5.1, 0.2], height: 0.38, phase: 3.9, light: false },
//   { pos: [1.55, 4.7, 0.55], height: 0.44, phase: 5.1, light: true },
//   { pos: [-2.75, 4.45, 0.95], height: 0.34, phase: 2.1, light: false },
// ];

// export function createFloatingCandles() {
//   const group = new THREE.Group();
//   group.name = "FloatingCandles";

//   const waxMat = new THREE.MeshStandardMaterial({
//     color: 0xf4e6c8,
//     emissive: 0xffb347,
//     emissiveIntensity: 0.25,
//     roughness: 0.72,
//   });

//   const wickMat = new THREE.MeshBasicMaterial({ color: 0x1a120b });
//   const flameMat = new THREE.MeshBasicMaterial({ color: 0xffe28a });
//   const haloMat = new THREE.MeshBasicMaterial({
//     color: 0xffae42,
//     transparent: true,
//     opacity: 0.32,
//     depthWrite: false,
//     blending: THREE.AdditiveBlending,
//   });

//   const items = [];

//   for (const spec of CANDLE_SPECS) {
//     const candle = new THREE.Group();
//     candle.position.set(...spec.pos);

//     const body = new THREE.Mesh(
//       new THREE.CylinderGeometry(0.036, 0.042, spec.height, 16),
//       waxMat
//     );
//     body.castShadow = true;
//     candle.add(body);

//     const wick = new THREE.Mesh(
//       new THREE.CylinderGeometry(0.004, 0.004, 0.025, 6),
//       wickMat
//     );
//     wick.position.y = spec.height / 2 + 0.01;
//     candle.add(wick);

//     const flame = new THREE.Mesh(new THREE.ConeGeometry(0.018, 0.065, 12), flameMat);
//     flame.position.y = spec.height / 2 + 0.048;
//     candle.add(flame);

//     const halo = new THREE.Mesh(new THREE.SphereGeometry(0.065, 12, 10), haloMat);
//     halo.position.copy(flame.position);
//     candle.add(halo);

//     let pointLight = null;
//     if (spec.light) {
//       pointLight = new THREE.PointLight(0xffb85c, 0.85, 5.5, 1.8);
//       pointLight.position.set(0, spec.height / 2 + 0.08, 0);
//       candle.add(pointLight);
//     }

//     group.add(candle);
//     items.push({
//       candle,
//       flame,
//       halo,
//       pointLight,
//       baseY: spec.pos[1],
//       phase: spec.phase,
//     });
//   }

//   function update(time) {
//     for (const item of items) {
//       const t = time + item.phase;
//       item.candle.position.y = item.baseY + Math.sin(t * 1.15) * 0.065;

//       const flicker =
//         0.92 + 0.08 * Math.sin(t * 9.5) + 0.05 * Math.cos(t * 15.3);
//       item.flame.scale.set(1, flicker, 1);
//       item.halo.scale.setScalar(0.95 + (flicker - 0.9) * 1.4);
//       if (item.pointLight) {
//         item.pointLight.intensity = 0.8 * flicker;
//       }
//     }
//   }

//   return { object: group, update };
// }
