"use client";

import React, { createContext, useContext, useState, useCallback, useMemo } from "react";
import { LetterBounds, CharacterState } from "@/types/character";

interface CharacterContextValue {
  letterBounds: LetterBounds[];
  setLetterBounds: (bounds: LetterBounds[]) => void;
  characterState: CharacterState;
  setCharacterState: (state: CharacterState) => void;
  stageRect: DOMRectReadOnly | null;
  setStageRect: (rect: DOMRectReadOnly | null) => void;
}

const CharacterContext = createContext<CharacterContextValue | null>(null);

export function CharacterProvider({ children }: { children: React.ReactNode }) {
  const [letterBounds, setLetterBounds] = useState<LetterBounds[]>([]);
  const [characterState, setCharacterState] = useState<CharacterState>("idle");
  const [stageRect, setStageRect] = useState<DOMRectReadOnly | null>(null);

  const handleSetLetterBounds = useCallback((bounds: LetterBounds[]) => {
    setLetterBounds(bounds);
  }, []);

  const handleSetCharacterState = useCallback((state: CharacterState) => {
    setCharacterState(state);
  }, []);

  const handleSetStageRect = useCallback((rect: DOMRectReadOnly | null) => {
    setStageRect(rect);
  }, []);

  const value = useMemo(
    () => ({
      letterBounds,
      setLetterBounds: handleSetLetterBounds,
      characterState,
      setCharacterState: handleSetCharacterState,
      stageRect,
      setStageRect: handleSetStageRect,
    }),
    [letterBounds, characterState, stageRect, handleSetLetterBounds, handleSetCharacterState, handleSetStageRect]
  );

  return (
    <CharacterContext.Provider value={value}>
      {children}
    </CharacterContext.Provider>
  );
}

export function useCharacterContext(): CharacterContextValue {
  const context = useContext(CharacterContext);
  if (!context) {
    // Return safe fallback if used outside CharacterProvider
    return {
      letterBounds: [],
      setLetterBounds: () => {},
      characterState: "idle",
      setCharacterState: () => {},
      stageRect: null,
      setStageRect: () => {},
    };
  }
  return context;
}

export function useLetterBounds(): LetterBounds[] {
  const { letterBounds } = useCharacterContext();
  return letterBounds;
}
