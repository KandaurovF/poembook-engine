import { describe, it, expect, beforeEach, vi } from "vitest";
import { BookEngine } from "../src/BookEngine";
import { eventBus } from "../src/events/EventBus";
import type { PageData } from "../src/types";

const samplePages: PageData[] = [
  { id: "1", content: "Page One", pageNumber: 0 },
  { id: "2", content: "Page Two", pageNumber: 1 },
  { id: "3", content: "Page Three", pageNumber: 2 },
];

describe("BookEngine", () => {
  let engine: BookEngine;
  let lastReadyPage: PageData | null = null;
  let lastChangedPage = -1;
  let lastBoundary: { direction: "start" | "end" } | null = null;

  beforeEach(() => {
    vi.restoreAllMocks();
    eventBus.removeAllListeners();
    engine = new BookEngine();

    lastReadyPage = null;
    lastChangedPage = -1;
    lastBoundary = null;

    eventBus.on("page:ready", (p: PageData) => (lastReadyPage = p));
    eventBus.on("page:change", ({ page }) => (lastChangedPage = page));
    eventBus.on("page:boundary", (data) => (lastBoundary = data));

    engine.registerPages(samplePages, 3);
  });

  it("инициализируется и устанавливает первую страницу", () => {
    const state = engine.getState();
    expect(state.currentPage).toBe(0);
    expect(state.totalPages).toBe(3);
    expect(lastReadyPage?.content).toBe("Page One");
  });

  it("переходит на следующую страницу при page:next", () => {
    eventBus.emit("page:next");
    expect(lastReadyPage?.content).toBe("Page Two");
    expect(lastChangedPage).toBe(1);

    eventBus.emit("page:next");
    expect(lastReadyPage?.content).toBe("Page Three");
    expect(lastChangedPage).toBe(2);
  });

  it("переходит на предыдущую страницу при page:prev", () => {
    eventBus.emit("page:next");
    eventBus.emit("page:prev");
    expect(lastReadyPage?.content).toBe("Page One");
    expect(lastChangedPage).toBe(0);
  });

  it("эмитит границу при достижении конца", () => {
    eventBus.emit("page:next");
    eventBus.emit("page:next");
    eventBus.emit("page:next");
    expect(lastBoundary).toEqual({ direction: "end" });
  });

  it("эмитит границу при достижении начала", () => {
    eventBus.emit("page:prev");
    expect(lastBoundary).toEqual({ direction: "start" });
  });

  it("устанавливает произвольную страницу через page:set", () => {
    eventBus.emit("page:set", samplePages[2]);
    expect(lastReadyPage?.content).toBe("Page Three");
    expect(lastChangedPage).toBe(2);
  });

  it("логирует ошибки при событии page:error", () => {
    const spy = vi.fn();
    eventBus.on("log", spy);

    eventBus.emit("page:error", { message: "Test error" });

    expect(spy).toHaveBeenCalledWith(
      expect.objectContaining({
        level: "error",
        message: expect.stringContaining("Page error"),
      })
    );
  });

  it("очищает подписки при dispose", () => {
    engine.dispose();
    // Проверяем косвенно: новые события не должны вызывать page:ready
    const spy = vi.fn();
    eventBus.on("page:ready", spy);
    eventBus.emit("page:next");
    expect(spy).not.toHaveBeenCalled();
  });
});

// import { describe, it, expect, beforeEach, vi } from "vitest";
// import { BookEngine } from "../src/BookEngine";
// import { eventBus } from "../src/events/EventBus";
// import type { PageData } from "../src/types";

// const samplePages: PageData[] = [
//   { id: "1", content: "Page One", pageNumber: 0 },
//   { id: "2", content: "Page Two", pageNumber: 1 },
//   { id: "3", content: "Page Three", pageNumber: 2 },
// ];

// describe("BookEngine", () => {
//   let engine: BookEngine;

//   beforeEach(() => {
//     vi.restoreAllMocks();
//     eventBus.removeAllListeners();
//     engine = new BookEngine();
//   });

//   it("обновляет состояние при событии page:ready", () => {
//     engine.registerPages(samplePages, 3);
//     const state = engine.getState();
//     expect(state.currentPage).toBe(0);
//     expect(state.totalPages).toBe(3);
//   });

//   it("emit'ит событие 'page:ready' и вызывает state:update", () => {
//     //  let readyPage: PageData | null = null;
//     let readyPage: PageData = { id: "", content: "", pageNumber: 0 };

//     eventBus.on("page:ready", (page) => {
//       readyPage = page;
//     });

//     engine.registerPages(samplePages, 3);
//     expect(readyPage?.content).toBe("Page One");

//     eventBus.emit("page:next");
//     expect(readyPage?.content).toBe("Page Two");
//   });

//   it("логирует ошибки при событии page:error", () => {
//     const spy = vi.fn();
//     eventBus.on("log", spy);

//     eventBus.emit("page:error", { message: "Test error" });

//     expect(spy).toHaveBeenCalledWith(
//       expect.objectContaining({
//         level: "error",
//         message: expect.stringContaining("Page error"),
//       })
//     );
//   });
// });
