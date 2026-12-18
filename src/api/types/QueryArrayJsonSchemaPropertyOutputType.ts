import * as core from '../../core';

export const QueryArrayJsonSchemaPropertyOutputType = {
  Array: 'array',
} as const;

export type QueryArrayJsonSchemaPropertyOutputType =
  (typeof QueryArrayJsonSchemaPropertyOutputType)[keyof typeof QueryArrayJsonSchemaPropertyOutputType];

export const queryArrayJsonSchemaPropertyOutputType: core.serialization.Schema<
  any,
  QueryArrayJsonSchemaPropertyOutputType
> = core.serialization.stringLiteral('array');
