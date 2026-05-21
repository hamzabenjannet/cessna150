import * as THREE from 'three';

export interface AircraftPayload {
  scene: THREE.Scene;
}

export const createAircraft = ({ scene }: AircraftPayload) => {
  const group = new THREE.Group();

  // Fuselage
  const fuselageGeom = new THREE.CylinderGeometry(0.5, 0.2, 5, 8);
  fuselageGeom.rotateX(Math.PI / 2);
  const fuselageMat = new THREE.MeshPhongMaterial({ color: 0xffffff });
  const fuselage = new THREE.Mesh(fuselageGeom, fuselageMat);
  group.add(fuselage);

  // Wings
  const wingGeom = new THREE.BoxGeometry(10, 0.1, 1.5);
  const wingMat = new THREE.MeshPhongMaterial({ color: 0xffffff });
  const wings = new THREE.Mesh(wingGeom, wingMat);
  wings.position.y = 0.5;
  group.add(wings);

  // Horizontal Stabilizer
  const hStabGeom = new THREE.BoxGeometry(3, 0.05, 0.8);
  const hStab = new THREE.Mesh(hStabGeom, wingMat);
  hStab.position.set(0, 0, -2.2);
  group.add(hStab);

  // Vertical Stabilizer
  const vStabGeom = new THREE.BoxGeometry(0.05, 1.2, 0.8);
  vStabGeom.translate(0, 0.6, 0);
  const vStab = new THREE.Mesh(vStabGeom, wingMat);
  vStab.position.set(0, 0, -2.2);
  group.add(vStab);

  // Propeller
  const propGeom = new THREE.BoxGeometry(2, 0.1, 0.05);
  const propMat = new THREE.MeshPhongMaterial({ color: 0x333333 });
  const prop = new THREE.Mesh(propGeom, propMat);
  prop.position.set(0, 0, 2.5);
  group.add(prop);

  scene.add(group);

  return { group, prop };
};
