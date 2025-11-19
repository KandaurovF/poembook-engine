// @poembook/renderer-canvas/CanvasPageMesh.ts
export class CanvasPageMesh {
constructor(
public width: number,
public height: number,
public pageNumber: number,
public content?: string,
) {}


toSceneNode(angle: number) {
return {
type: "page",
x: 0,
y: 0,
width: this.width,
height: this.height,
angle,
fill: "#faf7f1",
content: this.content,
pageNumber: this.pageNumber,
};
}
}