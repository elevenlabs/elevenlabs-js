import * as core from '../../core';

export const Type13 = {
  Boolean: 'boolean',
  String: 'string',
  Integer: 'integer',
  Number: 'number',
} as const;

export type Type13 = (typeof Type13)[keyof typeof Type13];

export const type13: core.serialization.Schema<any, Type13> = core.serialization.enum_([
  'boolean',
  'string',
  'integer',
  'number',
]);
