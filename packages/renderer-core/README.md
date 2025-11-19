# @poembook/renderer-core

Базовое ядро рендеринга для PoemBook — модуль, отвечающий за:
- физическую симуляцию перелистывания страниц,
- управление рендерерами (Canvas/WebGL/Custom),
- управление событиями,
- описание сцены (свет, параметры книги),
- единый жизненный цикл обновления (`tick`).

`renderer-core` не занимается отрисовкой.  
Он предоставляет стабильную основу для любых рендереров, включая:
- Canvas 2D,
- WebGL / WebGPU,
- SVG,
- React-рендерер,
- нативные рендереры в будущих платформах.

---


## 📁 Структура проекта

```
packages/renderer-core/
├── src/
│ ├── events/                      # система событий
│ │ ├── EventBus.ts               
│ │ ├── InputEvents.ts
│ │ ├── PhysicsEvents.ts
│ │ ├── RendererEvents.ts
│ │ └── index.ts
│ ├── physics/                     # физическая симуляция страниц
│ │ ├── PageTurnSimulation.ts
│ │ └── types.ts
│ ├── render/                      # базовый интерфейс рендереров
│ │ └── RendererBase.ts 
│ ├── scene/                       # описание параметров книги и освещения
│ │ ├── LightModel.ts ← описывает свет, направление, цвет
│ │ └── SceneDefinition.ts ← вся физическая сцена книги
│ ├── tests/
│ │ ├── _snapshots_/
│ │ | └── renderer-core-renderer-controller.full.test.ts.snap
│ │ ├── renderer-core-EventBus.test.ts
│ │ ├── renderer-core-physicsSystem.test.ts
│ │ ├── renderer-core-renderer-controller.full.test.ts
│ │ ├── renderer-core-rendererController.test.ts
│ │ ├── renderer-core.integration.test.ts
│ │ └── vitest.setup.ts
│ ├── index.ts
│ └── RendererController.ts
```

## ✨ Возможности

### ✔ Система событий
Полностью типизированный EventBus:

- `page:flip` — инициирование перелистывания,
- `render:physics:update` — обновление физики,
- `render:complete` — завершение кадра,
- события ввода и управления.

### ✔ Физика
Модуль `PageTurnSimulation` реализует:
- вычисление угла страницы,
- деформации,
- инерцию и возвращение в покой,
- будущие расширения под реалистичную физику.

### ✔ RendererController
Единая точка управления:
- подписывается на события,
- вызывает физику,
- передаёт данные в рендерер,
- управляет временем и dt.

### ✔ Плагинные рендереры
Любой рендерер реализует интерфейс:

```
RendererBase {
init(scene)
render(deformation)
resize(width, height)
destroy()
}
```

Это позволяет легко подключать новые рендереры.

---

## 📦 Установка

```bash
npm install @poembook/renderer-core
```
---

## 🚀 Быстрый старт

**Пример подключения RendererController:##
```ts
import { RendererController, eventBus } from "@poembook/renderer-core";

// создаём контроллер
const controller = new RendererController();

// подключаем рендерер (CanvasRenderer или свой)
controller.setRenderer(myRenderer);

// запускаем обновление
function frameLoop(ts: number) {
  controller.tick(ts);
  requestAnimationFrame(frameLoop);
}

requestAnimationFrame(frameLoop);

// пример: инициирование переворота страницы
eventBus.emit("page:flip", { page: 2, direction: "next" });
```

---

## 🧪 Тестирование

✅ Vitest обеспечивает:
- unit-тесты;
- интеграционные тесты;
- покрытие кода через V8.

**Запуск:**
```bash
yarn test
```

---

## 🎯 В планах
- расширенная физика (инерция, сопротивление, моделирование жесткой/мягкой обложки),
- поэтапная деформация страницы,
- слои тени, складок, бликов,
- адаптация к WebGPU и совместимость с WebGL2.

** 📄 Лицензия

MIT