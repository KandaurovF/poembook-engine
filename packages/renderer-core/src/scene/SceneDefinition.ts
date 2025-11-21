import { LightModel } from "./LightModel";
import { PageDeformation } from "../physics/types";

/**
 * Определение сцены для рендерера.
 *
 * Содержит основные элементы, которые рендерер должен отображать:
 * - источник света (light)
 * - страницы книги с их деформацией (pages)
 * - режим отображения страниц (mode)
 */
export interface SceneDefinition {
  light: LightModel;

  pages: PageDeformation[];

  mode: "single" | "spread";
}
