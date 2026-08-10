import * as THREE from "three";

export function createRoom() {
  const room = new THREE.Group();
  room.name = "Room";

  const wallMaterial = new THREE.MeshStandardMaterial({
    color: 0x251515,
    // color: 0xfff515, //debug color
    roughness: 0.95,
    metalness: 0.05,
  });

  const floorMaterial = new THREE.MeshStandardMaterial({
    color: 0x0e0e0e,
    roughness: 0.8,
    metalness: 0.1,
  });

  // Floor
  const floor = new THREE.Mesh(
    new THREE.PlaneGeometry(14, 12),
    floorMaterial,
  );

  floor.rotation.x = -Math.PI / 2;
  floor.position.y = 0;
  floor.receiveShadow = true;

  // Back wall
  const backWall = new THREE.Mesh(
    new THREE.PlaneGeometry(14, 7),
    wallMaterial,
  );

  backWall.position.set(0, 3.5, -4);
  backWall.receiveShadow = true;

  // Left wall
  const leftWall = new THREE.Mesh(
    new THREE.PlaneGeometry(8, 7),
    wallMaterial,
  );

  leftWall.rotation.y = Math.PI / 2;
  leftWall.position.set(-7, 3.5, 0);
  leftWall.receiveShadow = true;

  room.add(floor, backWall, leftWall);

  return room;
}