import { PageData, BookEngineState } from "../types/types";

export type AppEvents = {
  // Системные
  "app:init": void;
  "app:ready": void;
  log: {
    level: "info" | "warn" | "error" | "debug";
    message: string;
    module?: "system" | "core" | "engine" | "page" | "render" | "ui" | "net";
    context?: any;
  };

  // Книга
  "book:load": { bookId: string };
  "book:open": { bookId: string };
  "book:close": { bookId: string };
  "book:ready": void;
  "book:update": void; // состояние движка обновилось
  "book:loading": { loading: boolean; progress?: number };

  // --- Страницы ---
  "page:ready": PageData;
  "page:register": PageData[];
  "page:change": { page: number };
  "page:flip": { page: number; direction: "next" | "prev" };
  "page:boundary": { direction: "start" | "end" };
  "page:set": PageData;
  "page:next": void;
  "page:prev": void;
  "page:render": { page: number };
  "page:prefetch": { pages: number[] };

  // Анимация (важно для Unity/канвы)
  "animation:start": { page: number; type: "flip" | "zoom" };
  "animation:end": { page: number; type: "flip" | "zoom" };

  // UI
  // "ui:toggleMenu": void;
  // "ui:themeChange": { theme: "light" | "dark" };

  // --- Общее состояние движка ---
  "state:update": BookEngineState;

  // Ошибки
  error: { message: string; code?: string; source?: string };
  "page:error": { message: string };
  "book:error": { message: string };
};
