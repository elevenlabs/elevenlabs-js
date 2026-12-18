import * as core from '../../core';

export const QueryArrayJsonSchemaPropertyInputPropertyKind = {
  Array: 'array',
  Object: 'object',
} as const;

export type QueryArrayJsonSchemaPropertyInputPropertyKind =
  (typeof QueryArrayJsonSchemaPropertyInputPropertyKind)[keyof typeof QueryArrayJsonSchemaPropertyInputPropertyKind];

export const queryArrayJsonSchemaPropertyInputPropertyKind: core.serialization.Schema<
  any,
  QueryArrayJsonSchemaPropertyInputPropertyKind
> = core.serialization.enum_(['array', 'object']);
