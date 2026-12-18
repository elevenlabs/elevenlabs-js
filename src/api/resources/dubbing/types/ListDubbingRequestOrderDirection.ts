import * as core from '../../../../core';

export const ListDubbingRequestOrderDirection = {
  Descending: 'DESCENDING',
  Ascending: 'ASCENDING',
} as const;

export type ListDubbingRequestOrderDirection =
  (typeof ListDubbingRequestOrderDirection)[keyof typeof ListDubbingRequestOrderDirection];

export const listDubbingRequestOrderDirection: core.serialization.Schema<
  any,
  ListDubbingRequestOrderDirection
> = core.serialization.enum_(['DESCENDING', 'ASCENDING']);
