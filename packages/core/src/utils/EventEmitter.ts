export type EventHandler<Payload> = (payload: Payload) => void;

export class EventEmitter<Events extends Record<string, any>> {
  private listeners: {
    [K in keyof Events]?: Set<(payload: Events[K]) => void>;
  } = {};

  // on: handler gets exact payload type for the event key
  on<K extends keyof Events>(
    eventName: K,
    handler: (payload: Events[K]) => void
  ): void {
    if (!this.listeners[eventName]) this.listeners[eventName] = new Set();
    this.listeners[eventName]!.add(handler);
  }

  off<K extends keyof Events>(
    eventName: K,
    handler: (payload: Events[K]) => void
  ): void {
    this.listeners[eventName]?.delete(handler);
  }

  // emit: if Events[K] is void, call with no payload; otherwise require payload
  emit<K extends keyof Events>(
    eventName: K,
    ...args: Events[K] extends void ? [] : [payload: Events[K]]
  ): void {
    const payload = args[0] as Events[K];
    this.listeners[eventName]?.forEach((handler) => handler(payload));
  }

  removeAllListeners<K extends keyof Events>(eventName?: K): void {
    if (typeof eventName === "undefined") {
      this.listeners = {};
    } else {
      delete this.listeners[eventName];
    }
  }
}

/** Внешний интерфейс API — не раскрывает внутренних полей */
export type EventBusAPI<Events extends Record<string, any>> = {
  on<K extends keyof Events>(
    eventName: K,
    handler: (payload: Events[K]) => void
  ): void;
  off<K extends keyof Events>(
    eventName: K,
    handler: (payload: Events[K]) => void
  ): void;
  emit<K extends keyof Events>(
    eventName: K,
    ...args: Events[K] extends void ? [] : [payload: Events[K]]
  ): void;
  removeAllListeners<K extends keyof Events>(eventName?: K): void;
};
