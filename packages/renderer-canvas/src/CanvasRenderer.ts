// @poembook/renderer-canvas/CanvasRenderer.ts
import { RendererBase } from "@poembook/renderer-core";
import { SceneDefinition } from "@poembook/renderer-core";


export class CanvasRenderer implements RendererBase {
private ctx: CanvasRenderingContext2D | null = null;
private canvas: HTMLCanvasElement | null = null;


init(target: HTMLCanvasElement) {
this.canvas = target;
this.ctx = target.getContext("2d");
}


render(scene: SceneDefinition) {
if (!this.ctx || !this.canvas) return;
const ctx = this.ctx;


ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);


// базовый цикл отрисовки элементов сцены
for (const node of scene.nodes) {
if (node.type === "page") {
ctx.save();
ctx.translate(node.x, node.y);
ctx.rotate(node.angle ?? 0);
ctx.fillStyle = node.fill ?? "#fff";
ctx.fillRect(0, 0, node.width, node.height);
ctx.restore();
}
}
}


dispose() {
this.ctx = null;
this.canvas = null;
}
}