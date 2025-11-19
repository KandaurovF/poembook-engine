import { useEffect, useState } from "react";
import { BookEngine, BookEngineState } from "../core/BookEngine";

export function useBookEngine(engine: BookEngine) {
  const [state, setState] = useState<BookEngineState>(engine.getState());

  useEffect(() => {
    const update = (s: BookEngineState) => setState({ ...s });
    engine.on("state:update", update);
    engine.on("render", () => setState({ ...engine.getState() }));
    return () => {
      engine.off("state:update", update);
      engine.off("render", update);
    };
  }, [engine]);

  return {
    ...state,
    nextPage: () => engine.nextPage(),
    prevPage: () => engine.prevPage(),
    goToPage: (n: number) => engine.goToPage(n),
  };
}
