import * as core from '../../../../core';

export const ListDubbingRequestOrderBy = {
  CreatedAt: 'created_at',
  Name: 'name',
} as const;

export type ListDubbingRequestOrderBy =
  (typeof ListDubbingRequestOrderBy)[keyof typeof ListDubbingRequestOrderBy];

export const listDubbingRequestOrderBy: core.serialization.Schema<any, ListDubbingRequestOrderBy> =
  core.serialization.enum_(['created_at', 'name']);
