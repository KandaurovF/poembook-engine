import { eventBus } from "../events/EventBus";

export class LogService {
  static info(message: string) {
    console.info(message);
    eventBus.emit("log", { level: "info", message });
  }

  static error(message: string) {
    console.error(message);
    eventBus.emit("log", { level: "error", message });
  }
}

export const Log = LogService;
