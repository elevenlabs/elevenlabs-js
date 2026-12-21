import * as core from '../../core';

export const SortDirection = {
  Asc: 'asc',
  Desc: 'desc',
} as const;

export type SortDirection = (typeof SortDirection)[keyof typeof SortDirection];

export const sortDirection: core.serialization.Schema<any, SortDirection> =
  core.serialization.enum_(['asc', 'desc']);
