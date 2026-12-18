import * as core from '../../../../../../core';

export const ListFinetunesRequestSortDirection = {
  Asc: 'asc',
  Desc: 'desc',
} as const;

export type ListFinetunesRequestSortDirection =
  (typeof ListFinetunesRequestSortDirection)[keyof typeof ListFinetunesRequestSortDirection];

export const listFinetunesRequestSortDirection: core.serialization.Schema<
  any,
  ListFinetunesRequestSortDirection
> = core.serialization.enum_(['asc', 'desc']);
