import * as core from '../../core';

export const ArrayJsonSchemaPropertyInputPropertyKind = {
  Array: 'array',
  Object: 'object',
} as const;

export type ArrayJsonSchemaPropertyInputPropertyKind =
  (typeof ArrayJsonSchemaPropertyInputPropertyKind)[keyof typeof ArrayJsonSchemaPropertyInputPropertyKind];

export const arrayJsonSchemaPropertyInputPropertyKind: core.serialization.Schema<
  any,
  ArrayJsonSchemaPropertyInputPropertyKind
> = core.serialization.enum_(['array', 'object']);
