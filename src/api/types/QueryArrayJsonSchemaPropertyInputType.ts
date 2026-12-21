import * as core from '../../core';

export const QueryArrayJsonSchemaPropertyInputType = {
  Array: 'array',
} as const;

export type QueryArrayJsonSchemaPropertyInputType =
  (typeof QueryArrayJsonSchemaPropertyInputType)[keyof typeof QueryArrayJsonSchemaPropertyInputType];

export const queryArrayJsonSchemaPropertyInputType: core.serialization.Schema<
  any,
  QueryArrayJsonSchemaPropertyInputType
> = core.serialization.stringLiteral('array');
