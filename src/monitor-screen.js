

import * as THREE from "three";



function initialize(root) {
    const parent = root.querySelector(".canvas-container");
    const canvas = root.querySelector(".monitor-canvas");

    console.log("parent :", parent)

    const width = parent.clientWidth;
    const height = parent.clientHeight;

    const scene = new THREE.Scene();

    const renderer = new THREE.WebGLRenderer({
        canvas,
        antialias: true
    });

    renderer.setSize(width, height,false);
    renderer.setPixelRatio(
        Math.min(window.devicePixelRatio, 2)
    );

    const aspect = width / height;

    const viewHeight = 1;
    const viewWidth = viewHeight * aspect;

    const camera = new THREE.OrthographicCamera(
        -viewWidth / 2,
        viewWidth / 2,
        viewHeight / 2,
        -viewHeight / 2,
        0.1,
        100
    );

    camera.position.z = 5;

    renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    const radius = viewHeight / 2;

    // 1. Create a texture loader
    const textureLoader = new THREE.TextureLoader();

    // 2. Load your image file
    const myTexture = textureLoader.load('moon.jpg');

    const bumpTexture = textureLoader.load('moon_bump.jpeg');

    const sphere = new THREE.Mesh(
        new THREE.SphereGeometry(radius, 64, 64),
        new THREE.MeshStandardMaterial({
            map: myTexture,
            bumpMap: bumpTexture,
             bumpScale: 0.02,
                roughness: 1.0,
    metalness: 0.0
        })
    );
    sphere.castShadow = true;
sphere.receiveShadow = true;

    sphere.position.x = -viewWidth / 2;

    scene.add(sphere);

    const light = new THREE.DirectionalLight(0xffffff, 3);
light.position.set(4, 0, -2);
scene.add(light);



    const ambientLight =
        new THREE.AmbientLight(0xffffff, 0.4);

    scene.add(ambientLight);

    return {
        parent,
        sphere,
        canvas,
        scene,
        camera,
        renderer
    };
}




// function handleResize() {
//     camera.aspect =
//         window.innerWidth / window.innerHeight;

//     camera.updateProjectionMatrix();

//     renderer.setSize(
//         window.innerWidth,
//         window.innerHeight
//     );
// }



// window.addEventListener("resize", handleResize);



export function setupMoon(root) {

    const {
        sphere,
        canvas,
        scene,
        camera,
        renderer,
    } = initialize(root);
    renderer.setAnimationLoop(() => {
        sphere.rotateY(0.002);
        renderer.render(scene, camera);
    });
}
