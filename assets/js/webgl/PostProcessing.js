import { EffectComposer } from "three/addons/postprocessing/EffectComposer.js";
import { RenderPass } from "three/addons/postprocessing/RenderPass.js";

export default class PostProcessing {
  constructor(_option) {
    this.composer = null;
    this.scene = _option.scene;
    this.renderer = _option.renderer;
    this.camera = _option.camera;

    this.init();
  }

  init() {
    this.composer = new EffectComposer(this.renderer.instance);
    this.composer.addPass(
      new RenderPass(this.scene.instance, this.camera.instance)
    );
  }

  update() {
    this.composer?.render();
  }
}
