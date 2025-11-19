import { describe, it, expect, beforeEach, vi } from "vitest";
import { PageManager } from "../src/page/PageManager";
import { eventBus } from "../src/events/EventBus";
import type { PageData } from "../src/types";

const samplePages: PageData[] = [
  { id: "1", content: "Page One", pageNumber: 0 },
  { id: "2", content: "Page Two", pageNumber: 1 },
  { id: "3", content: "Page Three", pageNumber: 2 },
];

describe("PageManager", () => {
  let manager: PageManager;
  let readySpy: ReturnType<typeof vi.fn>;
  let changeSpy: ReturnType<typeof vi.fn>;
  let boundarySpy: ReturnType<typeof vi.fn>;

  beforeEach(() => {
    eventBus.removeAllListeners();
    readySpy = vi.fn();
    changeSpy = vi.fn();
    boundarySpy = vi.fn();

    manager = new PageManager();

    eventBus.on("page:ready", readySpy);
    eventBus.on("page:change", changeSpy);
    eventBus.on("page:boundary", boundarySpy);

    manager.registerPages(samplePages);
  });

  it("регистрирует страницы и эмитит первую", () => {
    expect(readySpy).toHaveBeenCalledWith(samplePages[0]);
    expect(changeSpy).toHaveBeenCalledWith({ page: 0 });
  });

  it("переключается на следующую страницу", () => {
    manager.nextPage();
    expect(readySpy).toHaveBeenLastCalledWith(samplePages[1]);
    expect(changeSpy).toHaveBeenLastCalledWith({ page: 1 });
  });

  it("переключается на предыдущую страницу", () => {
    manager.nextPage();
    manager.prevPage();
    expect(readySpy).toHaveBeenLastCalledWith(samplePages[0]);
    expect(changeSpy).toHaveBeenLastCalledWith({ page: 0 });
  });

  it("эмитит границу при попытке перейти за последнюю страницу", () => {
    manager.nextPage();
    manager.nextPage();
    manager.nextPage();
    expect(boundarySpy).toHaveBeenCalledWith({ direction: "end" });
  });

  it("эмитит границу при попытке перейти до первой страницы", () => {
    manager.prevPage();
    expect(boundarySpy).toHaveBeenCalledWith({ direction: "start" });
  });

  it("устанавливает произвольную страницу", () => {
    manager.setPage(samplePages[2]);
    expect(readySpy).toHaveBeenLastCalledWith(samplePages[2]);
    expect(changeSpy).toHaveBeenLastCalledWith({ page: 2 });
  });

  it("сбрасывает состояние при dispose", () => {
    manager.dispose();
    // после dispose попытка смены страниц не должна ничего эмитить
    readySpy.mockClear();
    manager.nextPage();
    expect(readySpy).not.toHaveBeenCalled();
  });
});

// import { describe, it, expect, beforeEach } from "vitest";
// import { PageManager } from "../src/page/PageManager";
// import { eventBus } from "../src/events/EventBus";
// import type { PageData } from "../src/types";

// const samplePages: PageData[] = [
//   { id: "1", content: "Page One", pageNumber: 0 },
//   { id: "2", content: "Page Two", pageNumber: 1 },
//   { id: "3", content: "Page Three", pageNumber: 2 },
// ];

// describe("PageManager", () => {
//   let manager: PageManager;
//   let lastReadyPage: PageData | null = null;
//   let lastChangedPage = -1;

//   beforeEach(() => {
//     manager = new PageManager();
//     lastReadyPage = null;
//     lastChangedPage = -1;

//     eventBus.removeAllListeners();
//     eventBus.on("page:ready", (page: PageData) => (lastReadyPage = page));
//     eventBus.on("page:change", ({ page }) => (lastChangedPage = page));

//     manager.registerPages(samplePages);
//   });

//   it("инициализируется и эмитит первую страницу", () => {
//     expect(lastReadyPage?.content).toBe("Page One");
//     expect(lastChangedPage).toBe(0);
//   });

//   it("переходит на следующую страницу", () => {
//     eventBus.emit("page:next");
//     expect(lastReadyPage?.content).toBe("Page Two");
//     expect(lastChangedPage).toBe(1);
//   });

//   it("переходит на предыдущую страницу", () => {
//     eventBus.emit("page:next");
//     eventBus.emit("page:prev");
//     expect(lastReadyPage?.content).toBe("Page One");
//     expect(lastChangedPage).toBe(0);
//   });

//   it("эмитит границу при попытке перейти за последнюю страницу", () => {
//     let boundary: { direction: "start" | "end" } | null = null;
//     eventBus.on("page:boundary", (data) => (boundary = data));

//     eventBus.emit("page:next");
//     eventBus.emit("page:next");
//     eventBus.emit("page:next");

//     expect(boundary).toEqual({ direction: "end" });
//   });

//   it("устанавливает страницу вручную", () => {
//     eventBus.emit("page:set", samplePages[2]);
//     expect(lastReadyPage?.content).toBe("Page Three");
//     expect(lastChangedPage).toBe(2);
//   });
// });
