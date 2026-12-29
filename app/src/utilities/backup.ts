import type { IndexableType } from "dexie";

import type { CanvasNoteModel } from "#/data/models.ts";
import { canvasServices } from "#/data/services-canvas";

type CanvasNoteCreateInput = Pick<CanvasNoteModel, "content"> & {
  position: Pick<CanvasNoteModel["position"], "x" | "y"> &
    Partial<Omit<CanvasNoteModel["position"], "x" | "y">>;
};

export type BackupObject = {
  id: "notedeck";
  version: string;
  timestamp: number;
  content: {
    notes: CanvasNoteModel[];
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

const toPublicNote = (value: unknown): CanvasNoteModel => {
  if (!isRecord(value) || !isNoteId(value.id)) {
    throw invalidNoteError();
  }

  if (
    typeof value.contentColor === "string" &&
    typeof value.contentProse === "string" &&
    typeof value.contentGhost === "boolean" &&
    (value.contentType === "mono" || value.contentType === "sans") &&
    isNumber(value.posX) &&
    isNumber(value.posY) &&
    isNumber(value.posZ) &&
    isNumber(value.posW) &&
    isNumber(value.posH)
  ) {
    return {
      id: value.id,
      content: {
        type: value.contentType,
        color: value.contentColor,
        prose: value.contentProse,
        ghost: value.contentGhost,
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
    typeof content.color === "string" &&
    typeof content.prose === "string" &&
    typeof content.ghost === "boolean" &&
    (content.type === "mono" || content.type === "sans") &&
    isRecord(position) &&
    isNumber(position.x) &&
    isNumber(position.y) &&
    isNumber(position.z) &&
    isNumber(position.width) &&
    isNumber(position.height)
  ) {
    return {
      id: value.id,
      content: {
        type: content.type,
        color: content.color,
        prose: content.prose,
        ghost: content.ghost,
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

  const legacyContent = value.content;
  if (
    typeof value.theme === "string" &&
    typeof legacyContent === "string" &&
    typeof value.isMonospace === "boolean" &&
    isNumber(value.posX) &&
    isNumber(value.posY) &&
    isNumber(value.posZ) &&
    isNumber(value.posW) &&
    isNumber(value.posH)
  ) {
    return {
      id: value.id,
      content: {
        type: value.isMonospace ? "mono" : "sans",
        color: value.theme,
        prose: legacyContent,
        ghost: false,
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

  if (
    typeof value.theme === "string" &&
    isRecord(legacyContent) &&
    typeof legacyContent.prose === "string" &&
    typeof legacyContent.monospace === "boolean" &&
    isRecord(position) &&
    isNumber(position.x) &&
    isNumber(position.y) &&
    isNumber(position.z) &&
    isNumber(position.width) &&
    isNumber(position.height)
  ) {
    return {
      id: value.id,
      content: {
        color: value.theme,
        prose: legacyContent.prose,
        type: legacyContent.monospace ? "mono" : "sans",
        ghost: false,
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
  const noteList = await canvasServices.note.list();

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

const toCreateInput = (note: CanvasNoteModel): CanvasNoteCreateInput => ({
  content: note.content,
  position: note.position,
});

export const restoreBackup = async (parsedBackup: BackupObject) => {
  await canvasServices.note.deleteAll();
  for (const note of parsedBackup.content.notes) {
    await canvasServices.note.create(toCreateInput(note));
  }
};
