import * as core from '../../core';

export const Type12 = {
  Boolean: 'boolean',
  String: 'string',
  Integer: 'integer',
  Number: 'number',
} as const;

export type Type12 = (typeof Type12)[keyof typeof Type12];

export const type12: core.serialization.Schema<any, Type12> = core.serialization.enum_([
  'boolean',
  'string',
  'integer',
  'number',
]);
