/**
 * События пользовательского ввода (инпута).
 * Управляют взаимодействием пользователя с рендерером (свайпы, клики, drag).
 */
export interface InputEvents {
  /** Свайп или перетаскивание страницы */
  "render:input:swipe": {
    direction: "left" | "right";
    velocity: number;
    strength?: number;
  };

  /** Нажатие кнопки навигации (UI-кнопки next/prev) */
  "render:input:nav": {
    action: "next" | "prev";
  };

  /** Пользователь зажал страницу и держит */
  "render:input:drag:start": { x: number; y: number };

  /** Перемещение удерживаемой страницы */
  "render:input:drag:move": {
    x: number;
    y: number;
    deltaX: number;
    deltaY: number;
  };

  /** Отпускание страницы */
  "render:input:drag:end": void;

  /** Клик/тап по области страницы */
  "render:input:tap": { x: number; y: number; double?: boolean };
}
