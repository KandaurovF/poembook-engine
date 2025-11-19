// src/tests/renderer-core.integration.test.ts
import { describe, it, expect, vi, beforeEach } from "vitest";
import { eventBus } from "../events/EventBus";
import { RendererController } from "../RendererController";

describe("renderer-core integration", () => {
  beforeEach(() => {
    eventBus.removeAllListeners();
  });

  it("should react to page flip events and update simulation", () => {
    const controller = new RendererController();

    const physicsSpy = vi.fn();
    eventBus.on("render:physics:update", physicsSpy);

    eventBus.emit("page:flip", { page: 1, direction: "next" });

    controller.tick(16.6);

    expect(physicsSpy).toHaveBeenCalled();
  });
});
