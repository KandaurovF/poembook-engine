import { createScopedEventBus } from "@poembook/core";
import type { RendererEvents } from "./RendererEvents";

/**
 * Глобальная (scoped) шина событий для renderer-core.
 *
 * Расширяет базовый eventBus ядра (`@poembook/core`),
 * добавляя собственные события рендера, физики и ввода.
 *
 * Пример:
 * ```ts
 * import { eventBus } from "@poembook/renderer-core";
 *
 * eventBus.on("render:update", ({ deltaTime }) => {
 *   console.log("Frame updated:", deltaTime);
 * });
 * ```
 */
export const eventBus = createScopedEventBus<RendererEvents>();

/** Типизированный интерфейс шины событий renderer-core. */
export type RendererEventBus = typeof eventBus;
