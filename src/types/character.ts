export type CharacterState =
  | "idle"
  | "curious"
  | "alert"
  | "interacting"
  | "startled";

export interface LetterBounds {
  letter: string;
  index: number;
  x: number;
  y: number;
  left: number;
  top: number;
  right: number;
  bottom: number;
  width: number;
  height: number;
  centerX: number;
  centerY: number;
  stageX: number;
  stageY: number;
}

export interface PointerState {
  x: number;
  y: number;
  vx: number;
  vy: number;
  speed: number;
  dirX: number;
  dirY: number;
  angle: number;
  isMoving: boolean;
}

export interface CharacterEnvironment {
  letterBounds: LetterBounds[];
  pointer: PointerState;
  state: CharacterState;
  stageRect: DOMRectReadOnly | null;
  prefersReducedMotion: boolean;
}
