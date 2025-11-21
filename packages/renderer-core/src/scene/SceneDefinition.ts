import { LightModel } from "./LightModel";
import { PageDeformation } from "../physics/types";
import { RenderMode } from "./RenderMode";

/**
 * Определение сцены для рендерера.
 *
 * Содержит основные элементы, которые рендерер должен отображать:
 * - источник света (light)
 * - страницы книги с их деформацией (pages)
 * - режим отображения страниц (mode)
 * - всё остальное расширяется адаптерами конкретных рендеров
 */
export interface SceneDefinition {
  light: LightModel;

  pages: PageDeformation[];

  mode: RenderMode;
}
