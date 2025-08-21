import * as THREE from "three";

export const light = (scene) => {
    // свет просто заполнение
    const createAmibendLight = () => {
        const ambiendLight = new THREE.AmbientLight("white", 0.2);
        scene.add(ambiendLight);
    };

    //свет 2 заполенение но с тенями на обьектах
    const createDirectionalLight = () => {
        const directionalLight = new THREE.DirectionalLight("white", 0.2);
        directionalLight.position.set(-2, -1, -1);
        scene.add(directionalLight);
    };

    //свет 3 направленный свет фонаря (пока нравится больше всего )
    const createPointLight = () => {
        const pointLight = new THREE.PointLight("white", 12, 200);
        pointLight.position.set(1.7, 1.7, 2.3);
        pointLight.name = "pointLight";
        scene.add(pointLight);
    };
    
    // показать источник света
    const createPointLightHelper = () => {
        const pointerLightHelper = new THREE.PointLightHelper(pointLight, 0.5)
        screen.add(pointerLightHelper);
    }

    //свет 4 направленный свет как из фонарика
    const createSpotLight = () => {
        const spotLight = new THREE.SpotLight("white", 2, 200);
        spotLight.position.set(1.5, 1.5, 2);
        scene.add(spotLight);
    };

    return {
        createAmibendLight,
        createDirectionalLight,
        createPointLight,
        createPointLightHelper,
        createSpotLight
    }
}