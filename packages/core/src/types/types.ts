// Данные отдельной страницы
export interface PageData {
  id: string; // ID страницы/стиха
  title?: string; // Название
  content: string; // Основной текст
  pageNumber: number; // Номер страницы в книге
  description?: string; // Краткое описание
  cover?: string; // Превью/обложка
  slug?: string; // Для SEO/роутинга
  order?: number; // Управление порядком
  collectionId?: string; // ID сборника
  writtenAt?: string | null; // Дата написания
  meta?: Record<string, any>; // любые доп. данные
}

// Состояние движка
export interface BookEngineState {
  currentPage: number;
  totalPages: number;
}
