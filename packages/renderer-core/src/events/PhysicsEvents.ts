/**
 * События физики рендерера.
 * Описывают движение и параметры страниц во время анимации листания.
 */
export interface PhysicsEvents {
  /** Обновление физических свойств страницы (угол, изгиб, сила пружины и т.п.) */
  "render:physics:update": {
    stiffness: number;
    angle: number;
    curvature: number;
    velocity: number;
  };

  /** Страница достигла состояния покоя (открыта, закрыта и т.д.) */
  "render:physics:rest": {
    page: number;
    position: "open" | "closed" | "mid";
  };

  /** Настройка физических параметров (жёсткость, затухание и т.п.) */
  "render:physics:config": {
    stiffness: number; // жёсткость
    damping: number; // затухание
    thickness: number; // толщина (влияет на инерцию)
  };
}
