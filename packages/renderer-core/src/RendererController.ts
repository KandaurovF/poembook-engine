import { eventBus } from "./events";

/**
 * Реактивный контроллер рендера — "мозг" renderer-core.
 * Управляет циклом обновления, физикой и реакцией на инпут.
 */
export class RendererController {
  private lastTime = 0;
  private running = false;
  private rafId: number | null = null;

  // параметры физики и страницы
  private physics = {
    stiffness: 0.85,
    damping: 0.15,
    angle: 0,
    velocity: 0,
  };

  constructor() {
    this.bindListeners();
  }

  /** Инициализация — аналог app:start */
  public init() {
    if (this.running) return;
    this.running = true;
    this.lastTime = performance.now();

    eventBus.emit("render:init", {});
    this.loop();
  }

  /** Остановка */
  public stop() {
    this.running = false;
    if (this.rafId) cancelAnimationFrame(this.rafId);
  }

  /** Одноразовое обновление — используется в тестах */
  public tick(deltaMs: number) {
    const deltaTime = deltaMs / 1000;
    this.updatePhysics(deltaTime);

    eventBus.emit("render:update", { deltaTime });
  }

  /** Главный цикл обновления (game loop) */
  private loop = (time?: number) => {
    if (!this.running) return;

    const now = time ?? performance.now();
    const deltaTime = (now - this.lastTime) / 1000; // в секундах
    this.lastTime = now;

    // обновляем физику страниц
    this.updatePhysics(deltaTime);

    // уведомляем подписчиков (например, движок рендера)
    eventBus.emit("render:update", { deltaTime });

    this.rafId = requestAnimationFrame(this.loop);
  };

  /** Обновление физических параметров страницы */
  private updatePhysics(deltaTime: number) {
    const { stiffness, damping } = this.physics;

    // простая пружинная модель (page flip)
    const targetAngle = 0;
    const force = -stiffness * (this.physics.angle - targetAngle);
    this.physics.velocity += force * deltaTime;
    this.physics.velocity *= 1 - damping;
    this.physics.angle += this.physics.velocity * deltaTime;

    eventBus.emit("render:physics:update", {
      stiffness,
      angle: this.physics.angle,
      curvature: Math.sin(this.physics.angle) * 0.3,
      velocity: this.physics.velocity,
    });

    // если почти остановились — зафиксировать
    if (
      Math.abs(this.physics.velocity) < 0.001 &&
      Math.abs(this.physics.angle) < 0.001
    ) {
      eventBus.emit("render:physics:rest", {
        page: 1,
        position: "open",
      });
    }
  }

  /** Подписка на внешние события (инпут, ядро и т.д.) */
  private bindListeners() {
    eventBus.on("render:input:drag:move", ({ deltaX = 0 }) => {
      // во время перетаскивания обновляем угол
      this.physics.angle = deltaX * 0.01;
      eventBus.emit("render:shadow:update", {
        intensity: Math.abs(this.physics.angle) * 0.5,
      });

      eventBus.emit("render:physics:update", {
        stiffness: this.physics.stiffness,
        angle: this.physics.angle,
        curvature: Math.sin(this.physics.angle) * 0.3,
        velocity: this.physics.velocity,
      });
    });

    eventBus.on("render:input:drag:end", () => {
      // отпустили страницу — запустить плавный возврат
      this.physics.velocity += -this.physics.angle * 2.0;
    });
  }
}
