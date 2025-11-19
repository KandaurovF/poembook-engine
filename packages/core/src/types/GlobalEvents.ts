import type { AppEvents } from "../events/AppEvents";

/**
 * Базовый интерфейс глобальных событий Poembook.
 * Используется всеми пакетами (renderer-core, ui, engine и т.д.)
 */
export interface GlobalEvents extends AppEvents {}

// declare global {
//   // Для совместимости со старым кодом и автодополнения
//   interface PoembookEvents extends GlobalEvents {}
// }
