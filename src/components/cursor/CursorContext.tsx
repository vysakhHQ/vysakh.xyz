"use client";

import React, { createContext, useContext, useState, ReactNode } from "react";

export type CursorState = "DEFAULT" | "SCROLL" | "VIEW" | "OPEN" | "DRAG" | "NEXT";

interface CursorContextType {
  cursorState: CursorState;
  setCursorState: (state: CursorState) => void;
  cursorLabel: string | null;
  setCursorLabel: (label: string | null) => void;
}

const CursorContext = createContext<CursorContextType>({
  cursorState: "DEFAULT",
  setCursorState: () => {},
  cursorLabel: null,
  setCursorLabel: () => {},
});

export function CursorProvider({ children }: { children: ReactNode }) {
  const [cursorState, setCursorState] = useState<CursorState>("DEFAULT");
  const [cursorLabel, setCursorLabel] = useState<string | null>(null);

  return (
    <CursorContext.Provider
      value={{
        cursorState,
        setCursorState,
        cursorLabel,
        setCursorLabel,
      }}
    >
      {children}
    </CursorContext.Provider>
  );
}

export function useCursor() {
  return useContext(CursorContext);
}
