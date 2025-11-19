// Полный мок RAF
global.requestAnimationFrame = (cb) =>
  setTimeout(() => cb(Date.now()), 16) as unknown as number;

global.cancelAnimationFrame = (id) => clearTimeout(id as unknown as number);

// Мок performance.now() если нужно
if (!global.performance) {
  global.performance = {
    now: () => Date.now(),
  } as any;
}
