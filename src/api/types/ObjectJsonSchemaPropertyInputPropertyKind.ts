import * as core from '../../core';

export const ObjectJsonSchemaPropertyInputPropertyKind = {
  Array: 'array',
  Object: 'object',
} as const;

export type ObjectJsonSchemaPropertyInputPropertyKind =
  (typeof ObjectJsonSchemaPropertyInputPropertyKind)[keyof typeof ObjectJsonSchemaPropertyInputPropertyKind];

export const objectJsonSchemaPropertyInputPropertyKind: core.serialization.Schema<
  any,
  ObjectJsonSchemaPropertyInputPropertyKind
> = core.serialization.enum_(['array', 'object']);
