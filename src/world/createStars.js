import * as THREE from "three";

export function createStars(count = 800, spread = 100) {
  const positions = new Float32Array(count * 3);

  for (let i = 0; i < positions.length; i++) {
    positions[i] = (Math.random() - 0.5) * spread;
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));

  const stars = new THREE.Points(
    geometry,
    new THREE.PointsMaterial({ color: 0xffffff, size: 0.05, sizeAttenuation: true })
  );
  stars.name = "Stars";

  return stars;
}
