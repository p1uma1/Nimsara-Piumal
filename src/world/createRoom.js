import * as THREE from "three";

export function createRoom() {
  const room = new THREE.Group();
  room.name = "Room";

  const textureLoader = new THREE.TextureLoader();

  // Carpet texture
  const carpetTexture = textureLoader.load(
  "/textures/black-tile.jpg",
  () => console.log("carpet loaded"),
  undefined,
  (err) => console.error("carpet failed", err)
);

  carpetTexture.wrapS = THREE.RepeatWrapping;
  carpetTexture.wrapT = THREE.RepeatWrapping;
  carpetTexture.repeat.set(4, 4);

    const wallTexture = textureLoader.load(
  "/textures/wall.png",
  () => console.log("carpet loaded"),
  undefined,
  (err) => console.error("carpet failed", err)
);

  const wallMaterial = new THREE.MeshStandardMaterial({
    map:wallTexture,
    roughness: 0.95,
  metalness: 0.05,
  side: THREE.DoubleSide,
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
  floor.castShadow = true;

  // Left wall
  const leftWall = new THREE.Mesh(
    new THREE.PlaneGeometry(8, 7),
    wallMaterial
  );

  leftWall.rotation.y = Math.PI / 2;
  leftWall.position.set(-7, 0, 0);
  leftWall.receiveShadow = true;
  leftWall.castShadow = true;
  
  // Left wall
  const rightWall = new THREE.Mesh(
    new THREE.PlaneGeometry(14, 14),
    wallMaterial
  );

  rightWall.rotation.y = -Math.PI / 2;
  rightWall.position.set(7, 3.5, 0);
  rightWall.receiveShadow = true;
  rightWall.castShadow = true;

  const topWall = new THREE.Mesh(
  new THREE.PlaneGeometry(14, 14),
  wallMaterial,
);

topWall.rotation.x = Math.PI / 2;

topWall.position.set(0, 7, 0);

topWall.receiveShadow = true;
topWall.castShadow = true;

  const spaceTexture = textureLoader.load("/textures/space.png");

  spaceTexture.colorSpace = THREE.SRGBColorSpace;

  const horizon = new THREE.Mesh(
    new THREE.PlaneGeometry(40, 20),
    new THREE.MeshBasicMaterial({
      map: spaceTexture,
    })
  );

  horizon.position.set(0, 7, -10);

  room.add(floor ,rightWall,horizon);

  return room;
}