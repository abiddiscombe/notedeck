import type { IndexableType } from "dexie";

export interface NoteContent {
  prose: string;
  monospace: boolean;
}

export interface NotePosition {
  x: number;
  y: number;
  z: number;
  width: number;
  height: number;
}

export interface Note {
  id: IndexableType;
  theme: string;
  content: NoteContent;
  position: NotePosition;
}

export interface DatabaseNote {
  id: IndexableType;
  posX: number;
  posY: number;
  posZ: number;
  posW: number;
  posH: number;
  theme: string;
  content: string;
  isMonospace: boolean;
}

export type NoteCreateInput = Pick<Note, "theme" | "content"> & {
  position: Pick<NotePosition, "x" | "y"> & Partial<Omit<NotePosition, "x" | "y">>;
};

export type NoteUpdate = {
  theme?: string;
  content?: Partial<NoteContent>;
  position?: Partial<NotePosition>;
};
