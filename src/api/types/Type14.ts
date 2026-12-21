import * as core from '../../core';

export const Type14 = {
  Boolean: 'boolean',
  String: 'string',
  Integer: 'integer',
  Number: 'number',
} as const;

export type Type14 = (typeof Type14)[keyof typeof Type14];

export const type14: core.serialization.Schema<any, Type14> = core.serialization.enum_([
  'boolean',
  'string',
  'integer',
  'number',
]);
