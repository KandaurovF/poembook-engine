import type { CanvasPageNode } from "../types";

export class CanvasPageMesh {
  constructor(
    public width: number,
    public height: number,
    public pageNumber: number,
    public content?: string
  ) {}

  toSceneNode(angle: number): CanvasPageNode {
    return {
      type: "page",
      pageNumber: this.pageNumber,
      x: 0,
      y: 0,
      width: this.width,
      height: this.height,
      angle,
      fill: "#faf7f1",
      content: this.content,
    };
  }
}
