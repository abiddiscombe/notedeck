import type { IndexableType } from "dexie";

import type { Note, NoteCreateInput } from "#/data/models.ts";
import { noteServices } from "#/data/services";

export type BackupObject = {
  id: "notedeck";
  version: string;
  timestamp: number;
  content: {
    notes: Note[];
  };
};

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null && !Array.isArray(value);

const isNumber = (value: unknown): value is number =>
  typeof value === "number" && Number.isFinite(value);

const isNoteId = (value: unknown): value is IndexableType =>
  typeof value === "string" || isNumber(value);

const invalidNoteError = () =>
  new Error(
    "Failed to restore backup. A note was missing required fields or had an unsupported format.",
  );

const toPublicNote = (value: unknown): Note => {
  if (!isRecord(value) || !isNoteId(value.id) || typeof value.theme !== "string") {
    throw invalidNoteError();
  }

  if (
    typeof value.content === "string" &&
    typeof value.isMonospace === "boolean" &&
    isNumber(value.posX) &&
    isNumber(value.posY) &&
    isNumber(value.posZ) &&
    isNumber(value.posW) &&
    isNumber(value.posH)
  ) {
    return {
      id: value.id,
      theme: value.theme,
      content: {
        prose: value.content,
        monospace: value.isMonospace,
      },
      position: {
        x: value.posX,
        y: value.posY,
        z: value.posZ,
        width: value.posW,
        height: value.posH,
      },
    };
  }

  const content = value.content;
  const position = value.position;
  if (
    isRecord(content) &&
    typeof content.prose === "string" &&
    typeof content.monospace === "boolean" &&
    isRecord(position) &&
    isNumber(position.x) &&
    isNumber(position.y) &&
    isNumber(position.z) &&
    isNumber(position.width) &&
    isNumber(position.height)
  ) {
    return {
      id: value.id,
      theme: value.theme,
      content: {
        prose: content.prose,
        monospace: content.monospace,
      },
      position: {
        x: position.x,
        y: position.y,
        z: position.z,
        width: position.width,
        height: position.height,
      },
    };
  }

  throw invalidNoteError();
};

export const createBackup = async () => {
  const noteList = await noteServices.list();

  const backupContent: BackupObject = {
    id: "notedeck",
    version: APP_VERSION,
    timestamp: Date.now(),
    content: {
      notes: noteList,
    },
  };

  return new Blob([JSON.stringify(backupContent)], {
    type: "application/json",
  });
};

export const unpackBackup = (content: string): BackupObject => {
  const parsed: unknown = JSON.parse(content);
  if (
    !isRecord(parsed) ||
    parsed.id !== "notedeck" ||
    typeof parsed.version !== "string" ||
    !isNumber(parsed.timestamp) ||
    !isRecord(parsed.content) ||
    !Array.isArray(parsed.content.notes)
  ) {
    throw new Error("Failed to restore backup. One or more fields were missing or invalid.");
  }

  return {
    id: "notedeck",
    version: parsed.version,
    timestamp: parsed.timestamp,
    content: {
      notes: parsed.content.notes.map(toPublicNote),
    },
  };
};

const toCreateInput = (note: Note): NoteCreateInput => ({
  theme: note.theme,
  content: note.content,
  position: note.position,
});

export const restoreBackup = async (parsedBackup: BackupObject) => {
  await noteServices.deleteAll();
  for (const note of parsedBackup.content.notes) {
    await noteServices.create(toCreateInput(note));
  }
};
