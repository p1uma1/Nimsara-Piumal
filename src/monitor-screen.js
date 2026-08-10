

import * as THREE from "three";



function initialize(root) {
      const parent = root.querySelector(".canvas-container");
    const canvas = root.querySelector(".monitor-canvas");

    console.log("parent :",parent)

    const width = parent.clientWidth;
    const height = parent.clientHeight;

    const scene = new THREE.Scene();

    const renderer = new THREE.WebGLRenderer({
        canvas,
        antialias: true
    });

    renderer.setSize(width, height);
    renderer.setPixelRatio(
        Math.min(window.devicePixelRatio, 2)
    );

    const aspect = width / height;

    const viewHeight = 2;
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

    const radius = viewHeight / 2;

    const sphere = new THREE.Mesh(
        new THREE.SphereGeometry(radius, 64, 64),
        new THREE.MeshStandardMaterial({
            color: 0x00ffff,
            roughness: 0.4
        })
    );

    const test = new THREE.Mesh(
    new THREE.SphereGeometry(radius, 64, 64),
    new THREE.MeshBasicMaterial({
        color: 0xffff00,
        side: THREE.DoubleSide
    })
);

test.position.set(0, 0, 0);

scene.add(test);

    sphere.position.x = -viewWidth / 2;

    scene.add(sphere);

    const light = new THREE.DirectionalLight(
        0xffffff,
        3
    );

    light.position.set(2, 3, 5);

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
        sphere.rotateZ(0.01);
        renderer.render(scene, camera);
    });
}
