import { SceneDefinition } from "@poembook/renderer-core";


export class CanvasScene implements SceneDefinition {
nodes = [];


add(node: any) {
this.nodes.push(node);
}
}