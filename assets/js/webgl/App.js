import Renderer from "./Renderer";
import Sizes from "./utils/Sizes";
import Camera from "./Camera";
import Scene from "./Scene";
import World from "./World";
import PostProcessing from "./PostProcessing";

/**
 * App constructor.
 * @constructor
 */
export default class Application {
  constructor(_params) {
    this.$canvas = _params.$canvas;

    this.sizes = new Sizes();
    this.scene = new Scene();
    this.renderer = new Renderer(this.$canvas, this.sizes.viewport);

    this.sizes.on("resize", () => {
      const { width, height } = this.sizes.viewport;
      this.renderer.instance.setSize(width, height);
      this.renderer.instance.setPixelRatio(
        Math.min(window.devicePixelRatio, 2)
      );
    });

    this.setupCamera();

    this.postProcessing = new PostProcessing({
      scene: this.scene,
      renderer: this.renderer,
      camera: this.camera,
    });

    this.world = null;
    this.setupWorld();

    this.onFrame();
  }

  setupCamera() {
    this.camera = new Camera({
      sizes: this.sizes,
    });

    this.scene.instance.add(this.camera.container);
  }

  setupWorld() {
    this.world = new World({
      scene: this.scene,
      renderer: this.renderer,
      camera: this.camera,
      $canvas: this.$canvas,
      sizes: this.sizes,
    });
    this.scene.instance.add(this.world.container);
  }

  onFrame = () => {
    requestAnimationFrame(this.onFrame);
    this.postProcessing.update();
  };
}
