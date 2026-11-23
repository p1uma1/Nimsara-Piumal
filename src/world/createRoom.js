import * as THREE from "three";
import { textureLoader } from "./loaders.js";

export function createRoom() {
  const room = new THREE.Group();
  room.name = "Room";

  const floorTexture = textureLoader.load("/textures/black-tile.jpg");
  floorTexture.wrapS = THREE.RepeatWrapping;
  floorTexture.wrapT = THREE.RepeatWrapping;
  floorTexture.repeat.set(4, 4);

  const wallTexture = textureLoader.load("/textures/wall.png");

  const floor = new THREE.Mesh(
    new THREE.PlaneGeometry(14, 12),
    new THREE.MeshStandardMaterial({
      color: 0x777777,
      map: floorTexture,
      roughness: 1,
      metalness: 0,
    })
  );
  floor.rotation.x = -Math.PI / 2;
  floor.receiveShadow = true;

  const rightWall = new THREE.Mesh(
    new THREE.PlaneGeometry(14, 14),
    new THREE.MeshStandardMaterial({
      map: wallTexture,
      roughness: 0.95,
      metalness: 0.05,
      side: THREE.DoubleSide,
    })
  );
  rightWall.rotation.y = -Math.PI / 2;
  rightWall.position.set(7, 3.5, 0);
  rightWall.receiveShadow = true;

  room.add(floor, rightWall);

  return room;
}
