import type { IndexableType } from "dexie";

export interface SettingsModel {
  id: IndexableType;
  key: string;
  value: string;
}

export interface CanvasNoteModel {
  id: IndexableType;
  content: {
    type: "sans" | "mono";
    color: string;
    prose: string;
    ghost: boolean;
  };
  position: {
    x: number;
    y: number;
    z: number;
    width: number;
    height: number;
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
  posH: number;
  contentType: CanvasNoteModel["content"]["type"];
  contentColor: string;
  contentProse: string;
  contentGhost: boolean;
}
