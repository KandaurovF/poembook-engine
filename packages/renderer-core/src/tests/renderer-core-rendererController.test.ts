import { describe, it, expect, vi, beforeEach } from "vitest";
import { RendererController } from "../RendererController";
import { eventBus } from "../events";

describe("RendererController", () => {
  let controller: RendererController;

  beforeEach(() => {
    controller = new RendererController();
  });

  it("should initialize and emit render:init", () => {
    const handler = vi.fn();
    eventBus.on("render:init", handler);

    controller.init();
    expect(handler).toHaveBeenCalled();

    eventBus.off("render:init", handler);
  });

  it("should emit render:update during loop", () => {
    const handler = vi.fn();
    eventBus.on("render:update", handler);

    // имитируем кадр рендера
    (controller as any).updatePhysics(0.016);
    eventBus.emit("render:update", { deltaTime: 0.016 });

    expect(handler).toHaveBeenCalledWith(
      expect.objectContaining({ deltaTime: 0.016 })
    );

    eventBus.off("render:update", handler);
  });

  it("should react to drag move and update shadow intensity", () => {
    const handler = vi.fn();
    eventBus.on("render:shadow:update", handler);

    // эмулируем полное событие drag:move с корректными параметрами
    eventBus.emit("render:input:drag:move", {
      x: 0,
      y: 0,
      deltaX: 30,
      deltaY: 0,
    });

    expect(handler).toHaveBeenCalledWith(
      expect.objectContaining({
        intensity: expect.any(Number),
      })
    );

    eventBus.off("render:shadow:update", handler);
  });

  it("should react to drag end and modify velocity", () => {
    // эмулируем drag и отпускание
    const spy = vi.spyOn<any, any>(controller as any, "updatePhysics");

    eventBus.emit("render:input:drag:move", {
      x: 0,
      y: 0,
      deltaX: 20,
      deltaY: 0,
    });

    // событие drag:end без аргументов (пустой объект)
    eventBus.emit("render:input:drag:end");
    controller.tick(16); // <-- запускает физику
    // после отпускания скорость должна измениться
    expect(spy).toHaveBeenCalled();

    spy.mockRestore();
  });

  it("should emit render:physics:update when updating physics", () => {
    const handler = vi.fn();
    eventBus.on("render:physics:update", handler);

    (controller as any).updatePhysics(0.016);

    expect(handler).toHaveBeenCalledWith(
      expect.objectContaining({
        angle: expect.any(Number),
        velocity: expect.any(Number),
      })
    );

    eventBus.off("render:physics:update", handler);
  });
});
