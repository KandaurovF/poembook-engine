import { SceneDefinition } from "../scene/SceneDefinition";

/**
 * Базовый интерфейс для рендереров.
 *
 * Определяет минимальный набор методов, чтобы рендерер мог
 * инициализироваться, отрисовывать сцену и освобождать ресурсы.
 */
export interface RendererBase {
  /**
   * Инициализация рендерера.
   * @param target
   * В Canvas — HTMLCanvasElement,
   * В Unity — GameObject,
   * В WebGL — WebGL context, и т.д.
   */
  init(target: any): void;

  /**
   * Отрисовка сцены.
   * @param scene Сцена, содержащая страницы, свет и режим
   */
  render(scene: SceneDefinition): void;

  /** Очистка ресурсов и подписок. */
  dispose(): void;
}
