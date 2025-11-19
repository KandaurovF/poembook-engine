// src/tests/EventBus.test.ts
import { describe, it, expect, vi } from "vitest";
import { eventBus as rendererBus } from "../events";
import { eventBus as coreBus } from "@poembook/core";

describe("eventBus (shared between core and renderer)", () => {
  it("should be the same instance as coreBus", () => {
    expect(rendererBus).toBe(coreBus);
  });

  it("should allow subscribing and emitting events", () => {
    const handler = vi.fn();

    rendererBus.on("book:ready", handler);
    rendererBus.emit("book:ready");

    expect(handler).toHaveBeenCalledTimes(1);
    rendererBus.off("book:ready", handler);
  });

  it("should support payloaded events", () => {
    const handler = vi.fn();
    const payload = { page: 5 };

    rendererBus.on("page:change", handler);
    rendererBus.emit("page:change", payload);

    expect(handler).toHaveBeenCalledWith(payload);
    rendererBus.off("page:change", handler);
  });

  it("should clean up listeners correctly", () => {
    const handler = vi.fn();

    rendererBus.on("book:update", handler);
    rendererBus.removeAllListeners("book:update");
    rendererBus.emit("book:update");

    expect(handler).not.toHaveBeenCalled();
  });
});
