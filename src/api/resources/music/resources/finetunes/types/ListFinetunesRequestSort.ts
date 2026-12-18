import * as core from '../../../../../../core';

export const ListFinetunesRequestSort = {
  CreatedAt: 'created_at',
  Name: 'name',
} as const;

export type ListFinetunesRequestSort =
  (typeof ListFinetunesRequestSort)[keyof typeof ListFinetunesRequestSort];

export const listFinetunesRequestSort: core.serialization.Schema<any, ListFinetunesRequestSort> =
  core.serialization.enum_(['created_at', 'name']);
