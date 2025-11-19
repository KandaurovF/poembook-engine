# 🪶 PoemBook Engine — Core Module

**PoemBook Engine** — это лёгкое, реактивное ядро для управления страницами, состоянием и событиями цифровых книг.  
Оно не зависит от UI-фреймворков и может использоваться как в браузере, так и в нативных клиентах или игровых движках.

---

## 📁 Структура проекта

```
packages/core/
├── src/
│   ├── events/
│   │   ├── AppEvents.ts          # Типы всех событий системы
│   │   └── EventBus.ts           # Централизованная шина событий
│   │
│   ├── page/
│   │   └── PageManager.ts        # Управление страницами книги
│   │
│   ├── services/
│   │   └── LogService.ts         # Централизованный логгер
│   │
│   ├── utils/
│   │   └── EventEmitter.ts       # Типизированный EventEmitter
│   │
│   ├── BookEngine.ts             # Главный движок книги
│   ├── types.ts                  # Общие типы данных
│   └── index.ts                  # Публичные экспорты пакета
│
├── tests/
│   ├── BookEngine.test.ts        # Тесты движка
│   └── PageManager.test.ts       # Тесты менеджера страниц
│
├── package.json
├── tsconfig.json
└── tsup.config.ts
```

---

## ⚙️ Архитектура

### 1. `EventBus`
Типобезопасная шина событий, построенная на основе собственного `EventEmitter` с жёсткой типизацией событий из `AppEvents`.

📄 **Файл:** `src/events/EventBus.ts`  
🧩 **Типы:** `src/events/AppEvents.ts`

**Пример:**
```ts
import { eventBus } from "@poembook/core";

eventBus.emit("page:next");
eventBus.on("page:ready", (page) => {
  console.log("Страница готова:", page);
});
```

---

### 2. `PageManager`
Отвечает за управление страницами книги — навигацию, границы, события.

📄 **Файл:** `src/page/PageManager.ts`

**Основные методы:**
- `registerPages(pages: PageData[], total?: number)` — регистрирует набор страниц.  
- `nextPage()` / `prevPage()` — переход между страницами.  
- `setPage(page: PageData)` — ручная установка страницы.  
- `dispose()` — очистка состояния.

**Пример:**
```ts
const manager = new PageManager();
manager.registerPages(pages);

eventBus.emit("page:next"); // переключение страницы
```

---

### 3. `BookEngine`
Главный управляющий модуль — связывает всё вместе:
- инициализирует `PageManager`;
- слушает и ретранслирует события;
- управляет состоянием книги (`BookEngineState`);
- логирует системные события.

📄 **Файл:** `src/BookEngine.ts`

**Основные методы:**
- `init(pages: PageData[])` — загрузка и регистрация страниц;
- `dispose()` — отключение подписок и очистка;
- `getState()` — возвращает текущее состояние движка.

**Пример:**
```ts
import { BookEngine, eventBus } from "@poembook/core";

const engine = new BookEngine();
engine.init(pages);

eventBus.on("state:update", (state) => {
  console.log("Текущее состояние:", state);
});
```

---

### 4. `LogService`
Упрощённый логгер, используемый всеми компонентами ядра.

📄 **Файл:** `src/services/LogService.ts`

**Пример:**
```ts
import { Log } from "@poembook/core";

Log.info("BookEngine initialized");
Log.error("Ошибка загрузки страницы", { code: "PAGE_LOAD_FAIL" });
```

---

### 5. `types.ts`
Содержит базовые типы данных, используемые ядром.

**Пример:**
```ts
export interface PageData {
  id: string;
  content: string;
  pageNumber: number;
}

export interface BookEngineState {
  currentPage: number;
  totalPages: number;
}
```

---

## 🧪 Тестирование

Все тесты написаны на **Vitest** и полностью покрывают поведение ядра.

**Запуск:**
```bash
yarn test
```

✅ Проверяются:
- регистрация и переключение страниц (`PageManager`);
- реакция движка на события (`BookEngine`);
- корректное логирование и обработка ошибок;
- очистка подписок при `dispose()`.

---

## 🚀 Использование

Пример минимальной инициализации в приложении:

```ts
import { BookEngine, eventBus } from "@poembook/core";

const pages = [
  { id: "1", content: "Первая страница", pageNumber: 0 },
  { id: "2", content: "Вторая страница", pageNumber: 1 },
];

const engine = new BookEngine();
engine.init(pages);

eventBus.emit("page:next"); // перейти вперёд
eventBus.emit("page:prev"); // перейти назад

eventBus.on("page:ready", (page) => {
  console.log("Текущая страница:", page.pageNumber);
});
```

---

## 🧭 Принципы ядра

- **Модульность** — каждая часть выполняет одну задачу.  
- **Типобезопасность** — все события и данные строго типизированы.  
- **Реактивность** — вся коммуникация строится через `eventBus`.  
- **Простота** — без внешних зависимостей, легко расширяется.  
- **UI-агностичность** — ядро не знает о React, Vue, Canvas и т.п.

---

## 📘 Планы на развитие

- [ ] Добавить логику предзагрузки страниц (`page:prefetch`)  
- [ ] Расширить `BookEngineState` (анимации, история, состояние загрузки)  
- [ ] Добавить интеграционный слой для UI (Next.js адаптер)  
- [ ] Настроить ESLint + Prettier для ядра  
- [ ] Опубликовать пакет `@poembook/core` на npm  

---

**PoemBook Engine © 2025**  
Создано с любовью 💫
