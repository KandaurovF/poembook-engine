import React from "react";
import { useBookEngine } from "../hooks/useBookEngine";

type BookViewerProps = {
  pages: { id: string; content: string }[];
};

export const BookViewer: React.FC<BookViewerProps> = ({ pages }) => {
  const engine = useBookEngine(pages);
  const page = engine.getCurrentPage();

  return (
    <div>
      <div>
        <button onClick={() => engine.prevPage()}>Prev</button>
        <button onClick={() => engine.nextPage()}>Next</button>
      </div>

      <div style={{ padding: 20 }}>
        <h3>Page {engine.getCurrentPageNumber() + 1}</h3>
        <p>{page?.content}</p>
      </div>
    </div>
  );
};
