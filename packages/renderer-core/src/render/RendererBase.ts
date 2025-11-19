import { SceneDefinition } from "../scene/SceneDefinition";

export interface RendererBase {
  init(target: HTMLCanvasElement | any): void;
  render(scene: SceneDefinition): void;
  dispose(): void;
}

// (в Unity реализация init() будет брать GameObject, а в Canvas — HTMLCanvasElement)
