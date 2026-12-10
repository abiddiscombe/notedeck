import { IndexableType } from "dexie";

export interface Note {
  id: IndexableType;
  posX: number;
  posY: number;
  posZ: number;
  posH: number;
  posW: number;
  theme: string;
  content: string;
  isMonospace: boolean;
}
