import * as THREE from "three";

export function createRoom() {
  const room = new THREE.Group();
  room.name = "Room";

  const textureLoader = new THREE.TextureLoader();

  // Carpet texture
  const carpetTexture = textureLoader.load("/textures/carpet.jpg");

  carpetTexture.wrapS = THREE.RepeatWrapping;
  carpetTexture.wrapT = THREE.RepeatWrapping;
  carpetTexture.repeat.set(4, 4);

  const wallMaterial = new THREE.MeshStandardMaterial({
    color: 0x251515,
    roughness: 0.95,
    metalness: 0.05,
  });

  const floorMaterial = new THREE.MeshStandardMaterial({
    color: 0x777777,
    map: carpetTexture,
    roughness: 1,
    metalness: 0,
  });

  // Carpet floor
  const floor = new THREE.Mesh(
    new THREE.PlaneGeometry(14, 12),
    floorMaterial
  );

  floor.rotation.x = -Math.PI / 2;
  floor.position.y = 0;
  floor.receiveShadow = true;

  // Left wall only
  const leftWall = new THREE.Mesh(
    new THREE.PlaneGeometry(8, 7),
    wallMaterial
  );

  leftWall.rotation.y = Math.PI / 2;
  leftWall.position.set(-7, 3.5, 0);
  leftWall.receiveShadow = true;

  const spaceTexture = textureLoader.load("/textures/space.png");

  spaceTexture.colorSpace = THREE.SRGBColorSpace;

  const horizon = new THREE.Mesh(
    new THREE.PlaneGeometry(40, 20),
    new THREE.MeshBasicMaterial({
      map: spaceTexture,
    })
  );

  horizon.position.set(0, 7, -10);

  room.add(floor, leftWall,horizon);

  return room;
}