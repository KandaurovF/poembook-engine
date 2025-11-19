/** Состояние физики страницы */
export interface PagePhysicsState {
  angle: number; // угол перелистывания
  velocity: number; // скорость изменения угла
  stiffness: number; // упругость
  damping: number; // затухание
}

/** Результат деформации страницы для рендера */
export interface PageDeformation {
  bendX: number;
  bendY: number;
  curvature: number;
  normal: [number, number, number]; // нормаль
}
