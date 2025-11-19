import { EventEmitter, type EventBusAPI } from "../utils/EventEmitter";
import type { GlobalEvents } from "../types/GlobalEvents";

/**
 * Глобальная шина событий Poembook.
 * Её можно расширять в других пакетах с помощью createScopedEventBus().
 */
export const eventBus: EventBusAPI<GlobalEvents> =
  new EventEmitter<GlobalEvents>();
export type EventBusType = typeof eventBus;

/**
 * Создаёт "scoped" версию eventBus с расширенным типом событий.
 * Полезно для пакетов вроде renderer-core, ui и т.д.
 *
 * Пример:
 * const eventBus = createScopedEventBus<MyExtendedEvents>();
 */
export function createScopedEventBus<T extends GlobalEvents>() {
  return eventBus as EventBusAPI<T>;
}
