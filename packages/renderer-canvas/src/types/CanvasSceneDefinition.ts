import type { SceneDefinition } from "@poembook/renderer-core";
import type { CanvasNode } from "../types";

export interface CanvasSceneDefinition extends SceneDefinition {
  nodes: CanvasNode[];
}
