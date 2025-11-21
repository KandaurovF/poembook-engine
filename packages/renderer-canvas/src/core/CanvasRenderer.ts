import type { RendererBase } from "@poembook/renderer-core";
import type { CanvasSceneDefinition, CanvasNode } from "../types";

export class CanvasRenderer implements RendererBase {
  private ctx: CanvasRenderingContext2D | null = null;
  private canvas: HTMLCanvasElement | null = null;

  init(target: HTMLCanvasElement) {
    this.canvas = target;
    this.ctx = target.getContext("2d");
  }

  render(scene: CanvasSceneDefinition) {
    if (!this.ctx || !this.canvas) return;
    const ctx = this.ctx;

    ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

    for (const node of scene.nodes) {
      this.drawNode(ctx, node);
    }
  }

  private drawNode(ctx: CanvasRenderingContext2D, node: CanvasNode) {
    switch (node.type) {
      case "page":
        ctx.save();
        ctx.translate(node.x, node.y);
        ctx.rotate(node.angle ?? 0);
        ctx.fillStyle = node.fill ?? "#fff";
        ctx.fillRect(0, 0, node.width, node.height);
        ctx.restore();
        break;

      case "shadow":
        ctx.save();
        ctx.globalAlpha = node.opacity;
        ctx.fillStyle = "black";
        ctx.fillRect(node.x, node.y, node.width, node.height);
        ctx.restore();
        break;

      case "debug":
        ctx.fillStyle = node.color ?? "red";
        ctx.fillText(node.label, node.x, node.y);
        break;
    }
  }

  dispose() {
    this.ctx = null;
    this.canvas = null;
  }
}
