import type { CanvasNode, CanvasSceneDefinition } from "../types";

/**
 * CanvasScene — реализация SceneDefinition для Canvas-платформы.
 */
export class CanvasScene implements CanvasSceneDefinition {
  light = { intensity: 1, direction: { x: 0, y: -1 } };
  pages = [];
  mode: "single" | "spread" = "single";

  nodes: CanvasNode[] = [];

  add(node: CanvasNode) {
    this.nodes.push(node);
  }
}
