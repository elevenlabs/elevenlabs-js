import * as core from '../../../../core';

export const ListPronunciationDictionariesRequestSort = {
  CreationTimeUnix: 'creation_time_unix',
  Name: 'name',
} as const;

export type ListPronunciationDictionariesRequestSort =
  (typeof ListPronunciationDictionariesRequestSort)[keyof typeof ListPronunciationDictionariesRequestSort];

export const listPronunciationDictionariesRequestSort: core.serialization.Schema<
  any,
  ListPronunciationDictionariesRequestSort
> = core.serialization.enum_(['creation_time_unix', 'name']);
