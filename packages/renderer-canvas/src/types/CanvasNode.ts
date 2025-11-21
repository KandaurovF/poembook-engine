/**
 * CanvasNode — лёгкая абстракция узла Canvas-сцены.
 */

export interface CanvasNodeBase {
  x: number;
  y: number;
  angle?: number;
}

export interface CanvasPageNode extends CanvasNodeBase {
  type: "page";
  pageNumber: number;
  width: number;
  height: number;
  fill?: string;
  content?: string;
  deformation?: any; // потом PageDeformation
}

export interface CanvasShadowNode extends CanvasNodeBase {
  type: "shadow";
  opacity: number;
  width: number;
  height: number;
}

export interface CanvasDebugNode extends CanvasNodeBase {
  type: "debug";
  label: string;
  color?: string;
}

export type CanvasNode = CanvasPageNode | CanvasShadowNode | CanvasDebugNode;
