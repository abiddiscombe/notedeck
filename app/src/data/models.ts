import type { IndexableType } from "dexie";

export interface SettingsModel {
  id: IndexableType;
  key: string;
  value: string;
}

export interface CanvasNoteModel {
  id: IndexableType;
  content: {
    size: 0 | 1 | 2 | 3;
    color: string;
    prose: string;
    ghost: boolean;
  };
  position: {
    x: number;
    y: number;
    z: number;
    width: number;
  };
}

export interface DatabaseSettingsModel {
  id: IndexableType;
  key: string;
  value: string;
}

export interface DatabaseCanvasNoteModel {
  id: IndexableType;
  posX: number;
  posY: number;
  posZ: number;
  posW: number;
  contentSize: CanvasNoteModel["content"]["size"];
  contentColor: string;
  contentProse: string;
  contentGhost: boolean;
}
