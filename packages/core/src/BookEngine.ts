import { eventBus } from "./events/EventBus";
import { Log } from "./services/LogService";
import { PageManager } from "./page/PageManager";
import type { PageData } from "./types/types";

export class BookEngine {
  private pageManager: PageManager;
  private state = {
    currentPage: 0,
    totalPages: 0,
  };

  constructor() {
    this.pageManager = new PageManager();

    // Управление страницами
    eventBus.on("page:next", () => this.pageManager.nextPage());
    eventBus.on("page:prev", () => this.pageManager.prevPage());
    eventBus.on("page:set", (page: PageData) => this.pageManager.setPage(page));

    // Обновление состояния
    eventBus.on("page:ready", (page: PageData) => {
      this.state.currentPage = page.pageNumber;
      eventBus.emit("state:update", this.state);
      Log.info(`[BookEngine] Page ready: ${page.pageNumber}`);
    });

    eventBus.on("page:error", (err: { message: string }) => {
      Log.error(`[BookEngine] Page error: ${err.message}`);
    });
  }

  registerPages(pages: PageData[], total: number) {
    this.state.totalPages = total;
    this.pageManager.registerPages(pages);
  }

  getState() {
    return this.state;
  }

  dispose() {
    this.pageManager.dispose();
    eventBus.removeAllListeners("page:next");
    eventBus.removeAllListeners("page:prev");
    eventBus.removeAllListeners("page:set");
  }
}
