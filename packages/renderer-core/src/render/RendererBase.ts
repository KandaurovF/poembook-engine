import { SceneDefinition } from "../scene/SceneDefinition";

/**
 * Базовый интерфейс для рендереров.
 *
 * Определяет минимальный набор методов, чтобы рендерер мог
 * инициализироваться, отрисовывать сцену и освобождать ресурсы.
 *
 * Для Canvas init получает HTMLCanvasElement,
 * для Unity/3D init может принимать GameObject.
 */
export interface RendererBase {
  /**
   * Инициализация рендерера.
   * @param target HTMLCanvasElement или аналогичный объект для рендеринга
   */
  init(target: HTMLCanvasElement | any): void;

  /**
   * Отрисовка сцены.
   * @param scene Сцена, содержащая страницы, свет и режим
   */
  render(scene: SceneDefinition): void;

  /** Очистка ресурсов и подписок. */
  dispose(): void;
}
