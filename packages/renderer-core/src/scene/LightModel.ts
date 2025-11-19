export interface LightModel {
  direction: [number, number, number]; // направление света
  intensity: number; // сила освещения (0..1)
  color?: string; // цвет, если применимо
  ambient?: number; // уровень рассеянного света
}
