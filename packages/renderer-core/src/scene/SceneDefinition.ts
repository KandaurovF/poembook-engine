import { LightModel } from "./LightModel";
import { PageDeformation } from "../physics/types";

export interface SceneDefinition {
  light: LightModel;
  pages: PageDeformation[];
  mode: "single" | "spread";
}
