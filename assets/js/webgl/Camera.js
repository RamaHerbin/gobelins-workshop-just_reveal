import * as THREE from 'three';

export default class Camera {
    constructor(_option) {
        this.sizes = _option.sizes;

        this.container = new THREE.Object3D();
        this.container.matrixAutoUpdate = false;

        this.setupInstance();
    }

    setupInstance() {
        const { width, height } = this.sizes.viewport;
        this.instance = new THREE.PerspectiveCamera(75, width / height, 0.01, 800);
        this.instance.position.set(0, 0, 50);

        this.container.add(this.instance);

        this.sizes.on('resize', () => {
            const { width, height } = this.sizes.viewport;
            this.instance.aspect = width / height;
            this.instance.updateProjectionMatrix();
        });
    }
}
