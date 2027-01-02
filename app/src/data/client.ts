import { Dexie, type IndexableType, type Table } from "dexie";

import type { DatabaseSettingsModel } from "./models";
import type { DatabaseCanvasNoteModel } from "./models";

export class MySubClassedDexie extends Dexie {
  /**
   * The settings table is unused but retained for future use.
   */

  settings!: Table<DatabaseSettingsModel, IndexableType, Omit<DatabaseSettingsModel, "id">>;
  canvasNotes!: Table<DatabaseCanvasNoteModel, IndexableType, Omit<DatabaseCanvasNoteModel, "id">>;

  constructor() {
    super("notedeck-db");

    this.version(1).stores({
      notes: "++id, theme, content, positionX, positionY, positionZ, isPriority, isMonospace",
    });

    this.version(2)
      .stores({
        notes: "++id, posX, posY, posZ, posH, posW, theme, content, isPriority, isMonospace",
        settings: "++id, content",
      })
      .upgrade((transaction) => {
        return transaction
          .table("notes")
          .toCollection()
          .modify((note) => {
            note.posX = note.positionX;
            note.posY = note.positionY;
            note.posZ = note.positionZ;
            note.posH = 200;
            note.posW = 400;
            delete note.positionX;
            delete note.positionY;
            delete note.positionZ;
          });
      });

    this.version(3).stores({
      notes: "++id, posX, posY, posZ, posH, posW, theme, content, isPriority, isMonospace",
      settings: "++id, &key, value",
    });

    this.version(4)
      .stores({
        notes: "++id, posX, posY, posZ, posH, posW, theme, content, isMonospace",
      })
      .upgrade((transaction) => {
        return transaction
          .table("notes")
          .toCollection()
          .modify((note) => {
            delete note.isPriority;
          });
      });

    this.version(5)
      .stores({
        notes: null,
        settings: "++id, &key, value",
        canvasNotes:
          "++id, posX, posY, posZ, posW, contentSize, contentColor, contentGhost, contentProse",
      })
      .upgrade((transaction) =>
        transaction
          .table("notes")
          .toCollection()
          .modify((note) => {
            note.contentSize = 1;
            note.contentColor = note.theme;
            note.contentProse = note.content;

            delete note.posH;
            delete note.theme;
            delete note.content;
            delete note.isMonospace;
          }),
      );
  }
}

const client = new MySubClassedDexie();

export default client;
