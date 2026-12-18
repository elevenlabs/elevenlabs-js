import * as core from '../../core';

export const ColumnFilterOperation = {
  In: 'in',
  NotIn: 'not_in',
  Le: 'le',
  Ge: 'ge',
  Lt: 'lt',
  Gt: 'gt',
  Eq: 'eq',
  Neq: 'neq',
} as const;

export type ColumnFilterOperation =
  (typeof ColumnFilterOperation)[keyof typeof ColumnFilterOperation];

export const columnFilterOperation: core.serialization.Schema<any, ColumnFilterOperation> =
  core.serialization.enum_(['in', 'not_in', 'le', 'ge', 'lt', 'gt', 'eq', 'neq']);
