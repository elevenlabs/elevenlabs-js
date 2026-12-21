import * as core from '../../core';

export const Currency = {
  Usd: 'usd',
  Eur: 'eur',
  Inr: 'inr',
  Pln: 'pln',
  Gbp: 'gbp',
} as const;

export type Currency = (typeof Currency)[keyof typeof Currency];

export const currency: core.serialization.Schema<any, Currency> = core.serialization.enum_([
  'usd',
  'eur',
  'inr',
  'pln',
  'gbp',
]);
