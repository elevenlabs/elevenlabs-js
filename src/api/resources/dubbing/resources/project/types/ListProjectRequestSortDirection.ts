import * as core from '../../../../../../core';

export const ListProjectRequestSortDirection = {
  Ascending: 'ASCENDING',
  Descending: 'DESCENDING',
} as const;

export type ListProjectRequestSortDirection =
  (typeof ListProjectRequestSortDirection)[keyof typeof ListProjectRequestSortDirection];

export const listProjectRequestSortDirection: core.serialization.Schema<
  any,
  ListProjectRequestSortDirection
> = core.serialization.enum_(['ASCENDING', 'DESCENDING']);
