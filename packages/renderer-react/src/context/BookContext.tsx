import React, { createContext, useContext, useMemo, useState } from "react";
import { BookEngine, RenderCallback } from "@poembook/renderer-core";

// Тип контекста
export interface BookContextValue {
  engine: BookEngine;
  currentPage: number;
  totalPages: number;
  nextPage: () => boolean;
  prevPage: () => boolean;
  goToPage: (page: number) => boolean;
}

// Создаем контекст
const BookContext = createContext<BookContextValue | null>(null);

// Провайдер
type BookProviderProps = {
  engine: BookEngine;
  children: React.ReactNode;
};

export const BookProvider: React.FC<BookProviderProps> = ({
  engine,
  children,
}) => {
  const [currentPage, setCurrentPage] = useState(engine.getCurrentPage());
  const totalPages = engine.getTotalPages();

  // Хук связи с движком core — обновление страницы
  useMemo(() => {
    const callback: RenderCallback = () => {
      setCurrentPage(engine.getCurrentPage());
    };
    engine.onRender(callback);
  }, [engine]);

  const value: BookContextValue = {
    engine,
    currentPage,
    totalPages,
    nextPage: () => engine.nextPage(),
    prevPage: () => engine.prevPage(),
    goToPage: (page) => engine.goToPage(page),
  };

  return <BookContext.Provider value={value}>{children}</BookContext.Provider>;
};

// Хук для удобного доступа к контексту
export const useBook = () => {
  const ctx = useContext(BookContext);
  if (!ctx) {
    throw new Error("useBook must be used inside <BookProvider>");
  }
  return ctx;
};
