import * as THREE from "three";

export async function createStars()

{const starGeometry = new THREE.BufferGeometry();

const starCount = 800;
const positions = [];

for (let i = 0; i < starCount; i++) {
  const x = (Math.random() - 0.5) * 100;
  const y = (Math.random() - 0.5) * 100;
  const z = (Math.random() - 0.5) * 100;

  positions.push(x, y, z);
}

starGeometry.setAttribute(
  "position",
  new THREE.Float32BufferAttribute(positions, 3)
);

const starMaterial = new THREE.PointsMaterial({
  color: 0xffffff,
  size: 0.05,
  sizeAttenuation: true,
});

const stars = new THREE.Points(
  starGeometry,
  starMaterial
);
return stars;
}