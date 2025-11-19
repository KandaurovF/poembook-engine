/**
 * @packageDocumentation
 * Основное ядро Poembook.
 *
 * Содержит:
 * - `eventBus` — глобальную шину событий и фабрику `createScopedEventBus`
 * - `LogService` — систему логирования
 * - `PageManager` — управление страницами книги
 * - `BookEngine` — минимальный движок книги
 *
 * Это базовый слой всей архитектуры Poembook.
 * Пакеты `renderer-core` и другие используют его как фундамент.
 */
export * from "./events/EventBus";
export type { EventBusAPI } from "./utils/EventEmitter";
export * from "./services/LogService";
export * from "./page/PageManager";
export * from "./BookEngine";
export * from "./types";
