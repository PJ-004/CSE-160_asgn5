import * as THREE from 'three';

function addGround(scene) {
    const groundGeometry = new THREE.PlaneGeometry(30, 30);
    const groundMaterial = new THREE.MeshBasicMaterial({
        color: 0x2f5d3a
    });
    const ground = new THREE.Mesh(groundGeometry, groundMaterial);
    ground.rotateX = -Math.PI / 2;
    ground.position.set(0, -5.55, 0)
    scene.add(ground)
 }

 function addCrate(scene) {
    const crate = new THREE.Mesh(
        new THREE.BoxGeometry(1, 1, 1),
        new THREE.MeshBasicMaterial({color: 0x8b5a2b})
    );

    crate.position.set(-2, 0.5, 0);
    scene.add(crate);
 }



function main() {
    
    const canvas = document.querySelector("canvas#main-scene");
    
    const renderer = new THREE.WebGLRenderer({canvas, antialias: true});
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x111827);

    addGround(scene);
    addCrate(scene);

    const camera = new THREE.PerspectiveCamera(
        90,
        window.innerWidth / window.innerHeight,
        0.1,
        100
    );
    camera.position.set(0, 40, 8);
    camera.lookAt(0, 3, 0);
    camera.up = (0, 1, 1);
 
    function mainLoop() {
        renderer.render(scene, camera);
        requestAnimationFrame(mainLoop);
    }

    mainLoop();
}

document.addEventListener("DOMContentLoaded", main);