import * as core from '../../../../core';

export const ListHistoryRequestSortDirection = {
  Asc: 'asc',
  Desc: 'desc',
} as const;

export type ListHistoryRequestSortDirection =
  (typeof ListHistoryRequestSortDirection)[keyof typeof ListHistoryRequestSortDirection];

export const listHistoryRequestSortDirection: core.serialization.Schema<
  any,
  ListHistoryRequestSortDirection
> = core.serialization.enum_(['asc', 'desc']);
