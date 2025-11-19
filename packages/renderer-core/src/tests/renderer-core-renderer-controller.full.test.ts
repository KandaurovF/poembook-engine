// renderer-controller.full.test.ts
import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { eventBus } from "../events/EventBus";
import { RendererController } from "../RendererController";

describe("RendererController — Full Test Suite", () => {
  beforeEach(() => {
    eventBus.removeAllListeners();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  // 1. init / stop
  it("should start and stop the update loop", () => {
    vi.useFakeTimers();

    const controller = new RendererController();
    const updateSpy = vi.fn();
    eventBus.on("render:update", updateSpy);

    controller.init();

    vi.advanceTimersByTime(50);

    expect(updateSpy).toHaveBeenCalled();

    controller.stop();

    const callsAtStop = updateSpy.mock.calls.length;

    vi.advanceTimersByTime(100);

    expect(updateSpy.mock.calls.length).toBe(callsAtStop);
  });

  // 2. RAF
  it("should run multiple physics updates through RAF", () => {
    vi.useFakeTimers();

    const controller = new RendererController();
    const physicsSpy = vi.fn();

    eventBus.on("render:physics:update", physicsSpy);

    controller.init();

    vi.advanceTimersByTime(1000);

    expect(physicsSpy.mock.calls.length).toBeGreaterThan(30);
  });

  // 3. Snapshot payload
  it("should produce stable physics update payloads (snapshot)", () => {
    const controller = new RendererController();
    const payloads: any[] = [];

    eventBus.on("render:physics:update", (p) => payloads.push(p));

    controller.tick(16.6);
    controller.tick(16.6);
    controller.tick(16.6);

    expect(payloads).toMatchSnapshot();
  });

  // 4. Drag → release → relax
  it("should drag page, then relax back toward zero angle", () => {
  const controller = new RendererController();

  let lastAngle = 0;
  eventBus.on("render:physics:update", (p) => (lastAngle = p.angle));

  // Тащим страницу → угол устанавливается
  eventBus.emit("render:input:drag:move", {
    x: 0,
    y: 0,
    deltaX: 40,
    deltaY: 0,
  });

  controller.tick(16.6);
  const initial = lastAngle;

  expect(initial).not.toBe(0);

  // Затем отпускаем
  eventBus.emit("render:input:drag:end");

  // Несколько тиков для затухания
  for (let i = 0; i < 50; i++) controller.tick(16.6);

  // Угол должен уменьшиться, но не обязательно стать 0
  expect(Math.abs(lastAngle)).toBeLessThan(Math.abs(initial));
});

  // 5. Order of events
  it("should emit physics before update", () => {
    const controller = new RendererController();

    const order: string[] = [];

    eventBus.on("render:physics:update", () => order.push("physics"));
    eventBus.on("render:update", () => order.push("update"));

    controller.tick(16.6);

    expect(order).toEqual(["physics", "update"]);
  });

  // 6. rest event
  it("should emit physics:rest after damping", () => {
    const controller = new RendererController();

    const restSpy = vi.fn();
    eventBus.on("render:physics:rest", restSpy);

    for (let i = 0; i < 500; i++) controller.tick(16.6);

    expect(restSpy).toHaveBeenCalled();
  });
});
