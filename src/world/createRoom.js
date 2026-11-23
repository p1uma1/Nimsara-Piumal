import * as THREE from "three";
import { textureLoader } from "./loaders.js";

// Enclosed Hogwarts wizard's study room (floor, ceiling, and all 4 walls).
// The front-behind wall (z = -0.22) sits right behind the desk so the
// Daily Prophet wall frame hangs flush on it.

const ROOM_W = 14; // x: -7 .. +7
const ROOM_H = 7; // y:  0 .. +7
const BACK_WALL_Z = -0.22; // wall behind the desk where the framed newspaper hangs
const FRONT_WALL_Z = 7.5; // wall behind the viewer/camera
const ROOM_D = FRONT_WALL_Z - BACK_WALL_Z;
const CENTER_Z = (FRONT_WALL_Z + BACK_WALL_Z) / 2;

export function createRoom() {
  const room = new THREE.Group();
  room.name = "Room";

  const floorTexture = textureLoader.load("/textures/black-tile.jpg");
  floorTexture.wrapS = THREE.RepeatWrapping;
  floorTexture.wrapT = THREE.RepeatWrapping;
  floorTexture.repeat.set(4, 4);

  const wallTexture = textureLoader.load("/textures/wall.png");
  wallTexture.wrapS = THREE.RepeatWrapping;
  wallTexture.wrapT = THREE.RepeatWrapping;
  wallTexture.repeat.set(2, 1);

  const woodTexture = textureLoader.load("/textures/desk.jpg");
  woodTexture.colorSpace = THREE.SRGBColorSpace;

  const floorMat = new THREE.MeshStandardMaterial({
    color: 0x6b5846,
    map: floorTexture,
    roughness: 0.92,
    metalness: 0.02,
  });

  const wallMat = new THREE.MeshStandardMaterial({
    color: 0xbda78e,
    map: wallTexture,
    roughness: 0.92,
    metalness: 0.04,
  });

  const ceilingMat = new THREE.MeshStandardMaterial({
    color: 0x2c1b0e,
    map: woodTexture,
    roughness: 0.85,
    metalness: 0.05,
  });

  const trimWoodMat = new THREE.MeshStandardMaterial({
    color: 0x221308,
    roughness: 0.6,
    metalness: 0.1,
  });

  const brassMat = new THREE.MeshStandardMaterial({
    color: 0xc89b3c,
    roughness: 0.32,
    metalness: 0.85,
  });

  // Floor
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(ROOM_W, ROOM_D), floorMat);
  floor.rotation.x = -Math.PI / 2;
  floor.position.set(0, 0, CENTER_Z);
  floor.receiveShadow = true;

  // Ceiling + wooden rafters
  const ceiling = new THREE.Mesh(
    new THREE.PlaneGeometry(ROOM_W, ROOM_D),
    ceilingMat
  );
  ceiling.rotation.x = Math.PI / 2;
  ceiling.position.set(0, ROOM_H, CENTER_Z);
  ceiling.receiveShadow = true;

  for (const x of [-4.5, -1.5, 1.5, 4.5]) {
    const beam = new THREE.Mesh(
      new THREE.BoxGeometry(0.28, 0.32, ROOM_D),
      trimWoodMat
    );
    beam.position.set(x, ROOM_H - 0.16, CENTER_Z);
    beam.castShadow = true;
    room.add(beam);
  }

  // Main wall behind the desk (where the framed Daily Prophet hangs)
  const backWall = new THREE.Mesh(
    new THREE.PlaneGeometry(ROOM_W, ROOM_H),
    wallMat
  );
  backWall.position.set(0, ROOM_H / 2, BACK_WALL_Z);
  backWall.receiveShadow = true;

  // Wainscoting wood paneling & brass chair-rail along the main wall
  const wainscot = new THREE.Mesh(
    new THREE.BoxGeometry(ROOM_W, 1.65, 0.05),
    trimWoodMat
  );
  wainscot.position.set(0, 0.825, BACK_WALL_Z + 0.025);
  wainscot.receiveShadow = true;

  const chairRail = new THREE.Mesh(
    new THREE.BoxGeometry(ROOM_W, 0.07, 0.08),
    brassMat
  );
  chairRail.position.set(0, 1.66, BACK_WALL_Z + 0.03);

  const crownMolding = new THREE.Mesh(
    new THREE.BoxGeometry(ROOM_W, 0.22, 0.22),
    trimWoodMat
  );
  crownMolding.position.set(0, ROOM_H - 0.11, BACK_WALL_Z + 0.08);

  // Wall behind the camera (completes the 4-wall enclosure)
  const frontWall = new THREE.Mesh(
    new THREE.PlaneGeometry(ROOM_W, ROOM_H),
    wallMat
  );
  frontWall.rotation.y = Math.PI;
  frontWall.position.set(0, ROOM_H / 2, FRONT_WALL_Z);
  frontWall.receiveShadow = true;

  // Left wall
  const leftWall = new THREE.Mesh(
    new THREE.PlaneGeometry(ROOM_D, ROOM_H),
    wallMat
  );
  leftWall.rotation.y = Math.PI / 2;
  leftWall.position.set(-ROOM_W / 2, ROOM_H / 2, CENTER_Z);
  leftWall.receiveShadow = true;

  // Right wall
  const rightWall = new THREE.Mesh(
    new THREE.PlaneGeometry(ROOM_D, ROOM_H),
    wallMat
  );
  rightWall.rotation.y = -Math.PI / 2;
  rightWall.position.set(ROOM_W / 2, ROOM_H / 2, CENTER_Z);
  rightWall.receiveShadow = true;

  // Side wall wainscoting
  for (const side of [-1, 1]) {
    const sideWainscot = new THREE.Mesh(
      new THREE.BoxGeometry(0.05, 1.65, ROOM_D),
      trimWoodMat
    );
    sideWainscot.position.set(
      (ROOM_W / 2 - 0.025) * side,
      0.825,
      CENTER_Z
    );
    room.add(sideWainscot);
  }

  room.add(
    floor,
    ceiling,
    backWall,
    wainscot,
    chairRail,
    crownMolding,
    frontWall,
    leftWall,
    rightWall
  );

  return room;
}
