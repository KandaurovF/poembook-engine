import type { GlobalEvents } from "@poembook/core";
import type { InputEvents } from "./InputEvents";
import type { PhysicsEvents } from "./PhysicsEvents";

/**
 * События рендерера Poembook.
 * Расширяют глобальные события ядра (`GlobalEvents`),
 * добавляя поведение, связанное с графикой, физикой и пользовательским вводом.
 */
export interface RendererEvents
  extends GlobalEvents,
    InputEvents,
    PhysicsEvents {
  /** Рендерер запущен (инициализация canvas, сцены и прочего) */
  "render:init": { canvas?: HTMLCanvasElement };

  /** Обновление кадра — аналог `requestAnimationFrame` */
  "render:update": { deltaTime: number };

  /** Пересоздание сцены (смена ориентации, ресайз окна и т.п.) */
  "render:resize": { width: number; height: number };

  /** Обновление освещения (ambient light и т.п.) */
  "render:light:update": { intensity: number; color?: string };

  /** Обновление визуальных эффектов (например, тень при сгибе страницы) */
  "render:shadow:update": { intensity: number };

  /** Окончание рендер-процесса кадра */
  "render:complete": void;
}
