import * as core from '../../core';

export const ColumnUnit = {
  Ms: 'ms',
  S: 's',
  Min: 'min',
  Duration: 'duration',
  Credits: 'credits',
  Usd: 'usd',
  Eur: 'eur',
  Inr: 'inr',
  Pln: 'pln',
  Gbp: 'gbp',
  Ratio: 'ratio',
  Rating: 'rating',
} as const;

export type ColumnUnit = (typeof ColumnUnit)[keyof typeof ColumnUnit];

export const columnUnit: core.serialization.Schema<any, ColumnUnit> = core.serialization.enum_([
  'ms',
  's',
  'min',
  'duration',
  'credits',
  'usd',
  'eur',
  'inr',
  'pln',
  'gbp',
  'ratio',
  'rating',
]);
