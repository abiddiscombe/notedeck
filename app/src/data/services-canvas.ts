import type { IndexableType } from "dexie";

import client from "./client";
import type { CanvasNoteModel, DatabaseCanvasNoteModel } from "./models";

type CanvasNotePosition = CanvasNoteModel["position"];
type CanvasNoteContent = CanvasNoteModel["content"];
type CanvasNoteCreateInput = Pick<CanvasNoteModel, "content"> & {
  position: Pick<CanvasNotePosition, "x" | "y"> & Partial<Omit<CanvasNotePosition, "x" | "y">>;
};
type CanvasNoteUpdate = {
  content?: Partial<CanvasNoteContent>;
  position?: Partial<CanvasNotePosition>;
};

const toPublicNoteModel = (record: DatabaseCanvasNoteModel): CanvasNoteModel => ({
  id: record.id,
  content: {
    type: record.contentType,
    color: record.contentColor,
    prose: record.contentProse,
    ghost: record.contentGhost,
  },
  position: {
    x: record.posX,
    y: record.posY,
    z: record.posZ,
    width: record.posW,
    height: record.posH,
  },
});

const toNoteDatabaseChanges = (
  updates: CanvasNoteUpdate,
): Partial<Omit<DatabaseCanvasNoteModel, "id">> => {
  const changes: Partial<Omit<DatabaseCanvasNoteModel, "id">> = {};

  if (updates.content?.type !== undefined) changes.contentType = updates.content.type;
  if (updates.content?.color !== undefined) changes.contentColor = updates.content.color;
  if (updates.content?.prose !== undefined) changes.contentProse = updates.content.prose;
  if (updates.content?.ghost !== undefined) changes.contentGhost = updates.content.ghost;

  if (updates.position?.x !== undefined) changes.posX = updates.position.x;
  if (updates.position?.y !== undefined) changes.posY = updates.position.y;
  if (updates.position?.z !== undefined) changes.posZ = updates.position.z;
  if (updates.position?.width !== undefined) changes.posW = updates.position.width;
  if (updates.position?.height !== undefined) changes.posH = updates.position.height;

  return changes;
};

const toNoteDatabaseModel = (note: CanvasNoteModel | Omit<CanvasNoteModel, "id">) => {
  const record = {
    posX: note.position.x,
    posY: note.position.y,
    posZ: note.position.z,
    posW: note.position.width,
    posH: note.position.height,
    contentType: note.content.type,
    contentColor: note.content.color,
    contentProse: note.content.prose,
    contentGhost: note.content.ghost,
  };

  return "id" in note ? { id: note.id, ...record } : record;
};

const _listNotes = async () => {
  return (await client.canvasNotes.toArray()).map(toPublicNoteModel);
};

const _createNote = async (args: CanvasNoteCreateInput) => {
  const lastIndex = await _getTopZIndex();
  const note: Omit<CanvasNoteModel, "id"> = {
    ...args,
    position: {
      x: args.position.x,
      y: args.position.y,
      z: args.position.z ?? lastIndex + 1,
      width: args.position.width ?? 400,
      height: args.position.height ?? 200,
    },
  };

  return client.canvasNotes.add(toNoteDatabaseModel(note));
};

const _updateNote = async (noteId: IndexableType, updates: CanvasNoteUpdate) => {
  return client.canvasNotes.update(noteId, toNoteDatabaseChanges(updates));
};

const _deleteNote = async (noteId: IndexableType) => {
  return client.canvasNotes.delete(noteId);
};

const _deleteAllNotes = async () => {
  return client.canvasNotes.clear();
};

const _notesPopulated = async () => {
  return (await client.canvasNotes.count()) !== 0;
};

const _getTopZIndex = async () => {
  const result = await client.canvasNotes.orderBy("posZ").last();
  return result?.posZ ?? 0;
};

export const canvasServices = {
  note: {
    list: _listNotes,
    create: _createNote,
    update: _updateNote,
    delete: _deleteNote,
    deleteAll: _deleteAllNotes,
    populated: _notesPopulated,
    getTopZIndex: _getTopZIndex,
  },
};
