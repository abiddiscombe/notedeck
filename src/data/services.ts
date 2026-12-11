import { IndexableType } from "dexie";

import client, { TABLE_NAMES } from "./client";
import { type Note } from "./models";

const _getAll = async () => {
  return await client.table(TABLE_NAMES.Notes).toArray();
};

const _getTopZIndex = async () => {
  const result = await client.table(TABLE_NAMES.Notes).orderBy("posZ").last();
  return result?.posZ || 0;
};

const _createOne = async (args: Partial<Omit<Note, "id">>) => {
  const lastIndex = await _getTopZIndex();
  await client.table(TABLE_NAMES.Notes).add({
    ...args,
    posX: args.posX || 10,
    posY: args.posY || 10,
    posH: args.posH || 200,
    posW: args.posW || 400,
    posZ: args.posZ || lastIndex + 1,
  });
};

const _updateOne = async (noteId: IndexableType, args: Partial<Omit<Note, "id">>) => {
  await client.table(TABLE_NAMES.Notes).update(noteId, args);
};

const _deleteOne = async (noteId: IndexableType) => {
  await client.table(TABLE_NAMES.Notes).where("id").equals(noteId).delete();
};

const _deleteAll = async () => {
  await client.table(TABLE_NAMES.Notes).clear();
};

export const notes = {
  getAll: _getAll,
  createOne: _createOne,
  updateOne: _updateOne,
  deleteOne: _deleteOne,
  deleteAll: _deleteAll,
  getTopZIndex: _getTopZIndex,
};
