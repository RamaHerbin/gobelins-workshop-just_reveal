import * as THREE from "three";

export default class Scene {
  constructor() {
    this.instance = new THREE.Scene();

    this.ambientLight = new THREE.AmbientLight(0xffffff, 0.2);
    this.directionalLight = new THREE.DirectionalLight(0xffffff, 0.2);

    this.directionalLight.castShadow = true;

    this.instance.add(this.ambientLight);
    this.instance.add(this.directionalLight);
  }
}
