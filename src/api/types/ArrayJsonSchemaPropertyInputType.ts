import * as core from '../../core';

export const ArrayJsonSchemaPropertyInputType = {
  Array: 'array',
} as const;

export type ArrayJsonSchemaPropertyInputType =
  (typeof ArrayJsonSchemaPropertyInputType)[keyof typeof ArrayJsonSchemaPropertyInputType];

export const arrayJsonSchemaPropertyInputType: core.serialization.Schema<
  any,
  ArrayJsonSchemaPropertyInputType
> = core.serialization.stringLiteral('array');
