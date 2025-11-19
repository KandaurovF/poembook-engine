// @poembook/renderer-canvas/RendererAdapter.ts
import { CanvasRenderer } from "./CanvasRenderer";
import { CanvasScene } from "./CanvasScene";
import { CanvasPageMesh } from "./CanvasPageMesh";
import { eventBus } from "@poembook/renderer-core";
import type { PageData } from "@poembook/core";

/**
 * RendererAdapter — связывает RendererController (через eventBus) и CanvasRenderer.
 * Подписывается на события и управляет Scene/узлами страниц.
 */
export class RendererAdapter {
  private renderer: CanvasRenderer;
  private scene: CanvasScene;
  private pages = new Map<number, CanvasPageMesh>();
  private canvas: HTMLCanvasElement;
  private activePage = 0;

  constructor(canvas: HTMLCanvasElement) {
    this.canvas = canvas;
    this.renderer = new CanvasRenderer();
    this.scene = new CanvasScene();

    this.bindEvents();
  }

  init() {
    this.renderer.init(this.canvas);
  }

  dispose() {
    this.renderer.dispose();
    eventBus.removeAllListeners("render:init");
    eventBus.removeAllListeners("render:update");
    eventBus.removeAllListeners("render:physics:update");
    eventBus.removeAllListeners("page:ready");
    eventBus.removeAllListeners("page:register");
    window.removeEventListener("resize", this.onResize);
  }

  private bindEvents() {
    eventBus.on("render:init", () => {
      this.init();
      this.onResize();
      window.addEventListener("resize", this.onResize);
    });

    // основной цикл рендера
    eventBus.on("render:update", ({ deltaTime }: { deltaTime: number }) => {
      // обновления логики можно применить здесь
      // просто отрисовываем текущую сцену
      this.renderer.render(this.scene as any);
    });

    // физика — применяем угол к активной странице
    eventBus.on("render:physics:update", (payload: any) => {
      const mesh = this.pages.get(this.activePage);
      if (!mesh) return;
      const node = mesh.toSceneNode(payload.angle);
      // обновляем ноду в сцене (по pageNumber)
      const idx = this.scene.nodes.findIndex(
        (n: any) => n.pageNumber === mesh.pageNumber
      );
      if (idx >= 0) {
        this.scene.nodes[idx] = node;
      } else {
        this.scene.add(node);
      }
    });

    // когда ядро сообщает, что страница готова — регистрируем
    eventBus.on("page:ready", (page: PageData) => {
      this.registerPage(page);
    });

    // дополнительно API: можно посылать полную регистрацию страниц
    eventBus.on("page:register", (pages: PageData[]) => {
      pages.forEach((p) => this.registerPage(p));
    });
  }

  private registerPage(page: PageData) {
    const width = this.canvas.width || 800;
    const height = this.canvas.height || 1000;

    const mesh = new CanvasPageMesh(
      width,
      height,
      page.pageNumber,
      page.content ?? ""
    );
    this.pages.set(page.pageNumber, mesh);

    // добавляем на сцену
    const node = mesh.toSceneNode(0);
    const exists = this.scene.nodes.find(
      (n: any) => n.pageNumber === node.pageNumber
    );
    if (!exists) this.scene.add(node);

    // ставим активную страницу
    this.activePage = page.pageNumber;
  }

  private onResize = () => {
    const dpr = window.devicePixelRatio || 1;
    const rect = this.canvas.getBoundingClientRect();
    this.canvas.width = Math.round(rect.width * dpr);
    this.canvas.height = Math.round(rect.height * dpr);
    // пересоздать меши с новыми размерами
    for (const mesh of this.pages.values()) {
      mesh.width = this.canvas.width;
      mesh.height = this.canvas.height;
      const idx = this.scene.nodes.findIndex(
        (n: any) => n.pageNumber === mesh.pageNumber
      );
      const node = mesh.toSceneNode(0);
      if (idx >= 0) this.scene.nodes[idx] = node;
    }
  };
}
