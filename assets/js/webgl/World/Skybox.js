import * as THREE from "three";

const TINT = 0x474734;

export default class Sky {

    constructor(_option) {
        this.renderer = _option.renderer;
        this.scene = _option.scene;
        this.camera = _option.camera;

        this.addSkyBox()
    }

    addSkyBox() {
        const size = 800;
        const skyboxGeo = new THREE.BoxGeometry(size, size, size)

        let skyboxArray = []
        const front = new THREE.TextureLoader().load("/img/skybox_v4/skybox_v4_4.jpg");
        const back = new THREE.TextureLoader().load("/img/skybox_v4/skybox_v4_1.jpg");
        const up = new THREE.TextureLoader().load("/img/skybox_v4/skybox_v4_2.jpg");
        const down = new THREE.TextureLoader().load("/img/skybox_v4/skybox_v4_6.jpg");
        const right = new THREE.TextureLoader().load("/img/skybox_v4/skybox_v4_5.jpg");
        const left = new THREE.TextureLoader().load("/img/skybox_v4/skybox_v4_3.jpg");


        // The source tiles are a bright blue nebula. TINT multiplies them down
        // to the near-black sky the design calls for, without re-authoring the
        // six textures.
        const tint = new THREE.Color(TINT);
        for (const map of [front, back, up, down, right, left]) {
            skyboxArray.push(new THREE.MeshBasicMaterial({map, color: tint}))
        }

        const skybox = new THREE.Mesh(skyboxGeo, skyboxArray)

        for (let i=0; i<6; i++) {
            skyboxArray[i].side = THREE.BackSide
        }


        this.scene.instance.add(skybox);
      }


}