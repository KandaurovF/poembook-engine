/**
 * @packageDocumentation
 * Симуляция перелистывания страницы.
 *
 * Использует простую физическую модель:
 *  - угол страницы (angle)
 *  - скорость изменения угла (velocity)
 *  - упругость (stiffness)
 *  - затухание (damping)
 *
 * Возвращает значения деформации страницы, используемые рендерером.
 */

import { PageDeformation, PagePhysicsState } from "./types";

export class PageTurnSimulation {
  /** Текущее состояние физики страницы */
  private state: PagePhysicsState;

  constructor(initial: Partial<PagePhysicsState> = {}) {
    this.state = {
      angle: 0,
      velocity: 0,
      stiffness: 0.1,
      damping: 0.05,
      ...initial,
    };
  }

  /** Текущий угол */
  get angle() {
    return this.state.angle;
  }

  /** Текущая скорость */
  get velocity() {
    return this.state.velocity;
  }

  /**
   * Применить внешнюю силу — увеличивает скорость перелистывания.
   * Используется в drag/swipe.
   */
  applyForce(force: number) {
    this.state.velocity += force;
  }

  /**
   * Сбросить состояние симуляции.
   */
  reset() {
    this.state.angle = 0;
    this.state.velocity = 0;
  }

  /**
   * Обновление физики страницы за один кадр.
   * @param dt — время в секундах
   * @param targetAngle — целевой угол (например, 0 при отпускании страницы)
   */
  update(dt: number, targetAngle: number): PageDeformation {
    const { angle, velocity, stiffness, damping } = this.state;

    // Δv = a * dt
    const accel = (targetAngle - angle) * stiffness - velocity * damping;
    const newVelocity = velocity + accel * dt;

    // Δx = v * dt
    const newAngle = angle + newVelocity * dt;

    // Сохраняем
    this.state.angle = newAngle;
    this.state.velocity = newVelocity;

    // Вычисляем форму деформации
    const bendX = Math.sin(newAngle) * 0.3;
    const bendY = Math.cos(newAngle) * 0.2;
    const curvature = Math.abs(Math.sin(newAngle) * 0.5);

    return {
      bendX,
      bendY,
      curvature,
      normal: [Math.sin(newAngle), 0, Math.cos(newAngle)],
    };
  }
}
