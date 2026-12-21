import * as core from '../../core';

export const Type11 = {
  Boolean: 'boolean',
  String: 'string',
  Integer: 'integer',
  Number: 'number',
} as const;

export type Type11 = (typeof Type11)[keyof typeof Type11];

export const type11: core.serialization.Schema<any, Type11> = core.serialization.enum_([
  'boolean',
  'string',
  'integer',
  'number',
]);
