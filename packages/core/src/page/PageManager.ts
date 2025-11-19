import { eventBus } from "../events/EventBus";
import type { PageData } from "../types/types";
import { Log } from "../services/LogService";

export class PageManager {
  private pages: PageData[] = [];
  private currentPage = 0;

  registerPages(pages: PageData[]) {
    this.pages = [...pages];
    this.currentPage = 0;

    if (this.pages.length > 0) {
      this.emitPage(this.pages[0]);
      Log.info(`[PageManager] Registered ${this.pages.length} pages`);
    }
  }

  nextPage() {
    if (this.currentPage < this.pages.length - 1) {
      this.currentPage++;
      this.emitPage(this.pages[this.currentPage]);
    } else {
      eventBus.emit("page:boundary", { direction: "end" });
      Log.info(`[PageManager] Boundary: end`);
    }
  }

  prevPage() {
    if (this.currentPage > 0) {
      this.currentPage--;
      this.emitPage(this.pages[this.currentPage]);
    } else {
      eventBus.emit("page:boundary", { direction: "start" });
      Log.info(`[PageManager] Boundary: start`);
    }
  }

  setPage(page: PageData) {
    this.currentPage = page.pageNumber;
    this.emitPage(page);
  }

  private emitPage(page: PageData) {
    eventBus.emit("page:ready", page);
    eventBus.emit("page:change", { page: page.pageNumber });
  }

  dispose() {
    this.pages = [];
    this.currentPage = 0;
  }
}
