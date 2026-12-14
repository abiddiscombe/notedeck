import type { IndexableType } from "dexie";

import client from "./client";
import type { DatabaseNote, Note, NoteCreateInput, NoteUpdate } from "./models";

const toPublicModel = (record: DatabaseNote): Note => {
  return {
    id: record.id,
    theme: record.theme,
    content: {
      prose: record.content,
      monospace: record.isMonospace,
    },
    position: {
      x: record.posX,
      y: record.posY,
      z: record.posZ,
      width: record.posW,
      height: record.posH,
    },
  };
};

function toDatabaseModel(note: Note): DatabaseNote;
function toDatabaseModel(note: Omit<Note, "id">): Omit<DatabaseNote, "id">;
function toDatabaseModel(note: Note | Omit<Note, "id">) {
  const record = {
    posX: note.position.x,
    posY: note.position.y,
    posZ: note.position.z,
    posW: note.position.width,
    posH: note.position.height,
    theme: note.theme,
    content: note.content.prose,
    isMonospace: note.content.monospace,
  };

  if ("id" in note) {
    return {
      id: note.id,
      ...record,
    };
  }

  return {
    ...record,
  };
}

const _list = async () => {
  return (await client.notes.toArray()).map(toPublicModel);
};

const _getTopZIndex = async () => {
  const result = await client.notes.orderBy("posZ").last();
  return result?.posZ ?? 0;
};

const _create = async (args: NoteCreateInput) => {
  const lastIndex = await _getTopZIndex();
  const note: Omit<Note, "id"> = {
    ...args,
    position: {
      x: args.position.x,
      y: args.position.y,
      z: args.position.z ?? lastIndex + 1,
      width: args.position.width ?? 400,
      height: args.position.height ?? 200,
    },
  };

  return client.notes.add(toDatabaseModel(note));
};

const toDatabaseChanges = (updates: NoteUpdate): Partial<Omit<DatabaseNote, "id">> => {
  const changes: Partial<Omit<DatabaseNote, "id">> = {};

  if (updates.theme !== undefined) {
    changes.theme = updates.theme;
  }
  if (updates.content?.prose !== undefined) {
    changes.content = updates.content.prose;
  }
  if (updates.content?.monospace !== undefined) {
    changes.isMonospace = updates.content.monospace;
  }
  if (updates.position?.x !== undefined) {
    changes.posX = updates.position.x;
  }
  if (updates.position?.y !== undefined) {
    changes.posY = updates.position.y;
  }
  if (updates.position?.z !== undefined) {
    changes.posZ = updates.position.z;
  }
  if (updates.position?.width !== undefined) {
    changes.posW = updates.position.width;
  }
  if (updates.position?.height !== undefined) {
    changes.posH = updates.position.height;
  }

  return changes;
};

const _update = async (noteId: IndexableType, updates: NoteUpdate) => {
  return client.notes.update(noteId, toDatabaseChanges(updates));
};

const _delete = async (noteId: IndexableType) => {
  return client.notes.delete(noteId);
};

const _deleteAll = async () => {
  return client.notes.clear();
};

export const noteServices = {
  list: _list,
  create: _create,
  update: _update,
  delete: _delete,
  deleteAll: _deleteAll,
  getTopZIndex: _getTopZIndex,
};
