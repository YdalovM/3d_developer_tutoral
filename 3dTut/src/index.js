import * as THREE from "three";
import { init } from "/core/init";
import { test } from "./utils/test";
import { light } from "./utils/light";
import {GLTFLoader} from "three/examples/jsm/loaders/GLTFLoader.js";
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass';
import { SMAAPass } from 'three/examples/jsm/postprocessing/SMAAPass';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass';


const { scene, camera, renderer, controls } = init();
const { createCube, createSphere, createTorus, spinForNameObj, createPlain } = test(scene);
const { createAmibendLight, createDirectionalLight, createPointLight, createPointLightHelper, createSpotLight} = light(scene)

const raycester = new THREE.Raycaster();
const mouse = new THREE.Vector2();

const loader = new GLTFLoader();


let isAnimate = false
// создаем свет
createAmibendLight()
createPointLight();
createDirectionalLight();

// создаем все объекты
// createPlain()
// createCube();

//GSAP - анимации
// const cube = scene.getObjectByName("Cube");
// const cubeAnimate = () => {
//   isAnimate = true
  
//   gsap.to(cube.position, {
//     y: 0.2,
//     x: 0.2,
//     z: -0.2,
    
//     duration: 0.06,
//     ease: "power1.linear",
//     repeat: 1,
//     yoyo: true,
//     onComplete: () => {
//       isAnimate = false
//     }  
      
//   })

  
// }


// END-GSAP



// при нажатии на экран выпускается луч
function onMouseMove(event) {
  mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
  mouse.y = -(event.clientY / window.innerHeight) * 2 + 1;
  // выпускается луч
  raycester.setFromCamera(mouse, camera);

  // записываются все объекты, которые пересекает луч
  const intersects = raycester.intersectObjects(scene.children);
  
  // если луч пересекает объект, то выводится его имя
  if (intersects.length > 0) {
    const intersectedObject = intersects[0].object;
    console.log(intersectedObject.name);
  }
}

const onMouseClick = () => {
  if(!isAnimate) return cubeAnimate()
};

// window.addEventListener("mousemove", onMouseMove);
// window.addEventListener("click", onMouseClick);


loader.load(
  "src/models/need_some_space/scene.gltf",
  (gltf) => {
    console.log(gltf.scene);
    gltf.scene.traverse((child) => {
      if (child.material) {
        child.material.color.set(1, 0.05, 0.05);
        child.material.roughness = 0.5;
        child.material.metalness = 0.5;
        child.material.transparent = true;
        child.material.depthWrite = false;
      }
    });
    gltf.scene.name = "need_some_space";
    gltf.scene.position.set(-2, -1, 2);
    scene.add(gltf.scene);
  },
  (xhr) => {
    console.log((xhr.loaded / xhr.total) * 100 + "% loaded");
  },
  (error) => {
    console.log("An error happened", error);
  }
);

const bloomPass = new UnrealBloomPass(
  new THREE.Vector2(window.innerWidth, window.innerHeight),
  2,
  10,
  5 
);

const composer = new EffectComposer(renderer);
composer.addPass(new RenderPass(scene, camera));
composer.addPass(new SMAAPass());
composer.addPass(bloomPass);

renderer.setClearColor(0x000000);
renderer.setPixelRatio(window.devicePixelRatio);

window.addEventListener("click", () => {
  spinForNameObj("need_some_space")
});

// createCube()
// spinForNameObj("Cube")
function animate() {
  requestAnimationFrame(animate);



  controls.update();
  renderer.render(scene, camera);
}

animate();
