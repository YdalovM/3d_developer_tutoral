import * as THREE from "three";

export const test = (scene) => {
  const createCube = () => {
    const texture = new THREE.TextureLoader().load("src/img/cube.png");

    const textureMaterial = new THREE.MeshStandardMaterial({
      map: texture,
    });

    const geometry = new THREE.BoxGeometry();
    //   const cubeMaterial = new THREE.MeshBasicMaterial({ color: 0x00ff00 });

    const cube = new THREE.Mesh(geometry, textureMaterial);

    cube.position.set(0, 0, 0);
    cube.name = "Cube";
    scene.add(cube);
  };

  const createSphere = () => {
    const sphereGeometry = new THREE.SphereGeometry(0.5, 64, 64);
    const sphereMaterial = new THREE.MeshPhongMaterial({
      color: "red",
      emissive: "white",
    });
    const sphere = new THREE.Mesh(sphereGeometry, sphereMaterial);
    sphere.position.set(0, 0, 0);
    sphere.name = "Sphere";
    scene.add(sphere);
  };

  const createTorus = () => {
    const torus = new THREE.Mesh(
      new THREE.TorusGeometry(0.7, 0.2, 16, 100),
      new THREE.MeshBasicMaterial({ color: 0xff0000 })
    );
    torus.position.set(0, -2.5, -1);
    torus.name = "Torus";
    scene.add(torus);
  };
  const spinForNameObj = (name) => {
    requestAnimationFrame(() => spinForNameObj(name));
    const obj = scene.getObjectByName(name);

    // Если объект еще не в группе, создаем группу и добавляем объект в нее
      if (!obj.parent.userData.isPivotGroup) {
          const group = new THREE.Group();
          group.userData.isPivotGroup = true; // Помечаем группу как pivot group
          scene.add(group);
          group.add(obj);

          // Смещаем объект так, чтобы его визуальный центр совпал с локальным центром группы
          const box = new THREE.Box3().setFromObject(obj);

          const center = box.getCenter(new THREE.Vector3());
          obj.position.sub(center); // Корректируем позицию объекта
      }
      const axesHelper = new THREE.AxesHelper(5);
      obj.parent.add(axesHelper);

      obj.add(axesHelper);
      // Вращаем группу
      obj.parent.rotation.y += 0.004;
      // obj.parent.rotation.x += 0.1;
      // obj.parent.rotation.z += 0.1;
  };

  const createPlain = () => {
    const plain = new THREE.Mesh(
      new THREE.PlaneGeometry(5, 5),
      new THREE.MeshStandardMaterial({ color: "gray" })
    );
    plain.rotation.x = -Math.PI / 2;
    plain.position.y = -1;
    plain.name = "Plain";
    scene.add(plain);
  }
  return {
    createCube,
    createSphere,
    createTorus,
    spinForNameObj,
    createPlain
  };
};
