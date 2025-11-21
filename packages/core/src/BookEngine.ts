import { eventBus } from "./events/EventBus";
import { Log } from "./services/LogService";
import { PageManager } from "./page/PageManager";
import type { PageData } from "./types/types";

/**
 * BookEngine — центральное ядро приложения Poembook.
 *
 * Отвечает за:
 * - управление страницами книги (через PageManager)
 * - навигацию вперёд/назад/установку конкретной страницы
 * - реакцию на внешние события (page:next, page:prev, page:set)
 * - публикацию состояния книги для UI и рендера (state:update)
 * - передачу информации о зарегистрированных страницах наружу (page:register)
 *
 * Архитектура:
 * ┌────────────────────┐
 * │   BookEngine        │ ← Управляет состоянием и страницами
 * ├────────────────────┤
 * │  PageManager        │ ← Логика отдельных страниц
 * └────────────────────┘
 *       │ emits
 *       ▼
 *  eventBus (global reactive system)
 *
 * Используемые события:
 * - page:next        — запрос перейти на следующую страницу
 * - page:prev        — запрос перейти на предыдущую страницу
 * - page:set         — установить конкретную страницу
 * - page:ready       — текущая страница подготовлена (от PageManager)
 * - page:register    — зарегистрирован набор страниц (используется рендерами)
 * - page:error       — ошибка в процессе подготовки страницы
 * - state:update     — обновление состояния книги
 *
 * Жизненный цикл:
 * 1) BookEngine создаёт PageManager
 * 2) подписывается на события навигации
 * 3) получает страницы через registerPages()
 * 4) сообщает о списке страниц рендерам (page:register)
 * 5) реагирует на page:ready, обновляя текущее состояние
 *
 * Важно: BookEngine сам не занимается визуализацией —
 * он только управляет состоянием и сообщает рендерам,
 * что и когда должно отображаться.
 */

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
    eventBus.emit("page:register", pages);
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
