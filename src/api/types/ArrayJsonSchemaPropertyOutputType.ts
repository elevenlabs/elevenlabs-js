import * as core from '../../core';

export const ArrayJsonSchemaPropertyOutputType = {
  Array: 'array',
} as const;

export type ArrayJsonSchemaPropertyOutputType =
  (typeof ArrayJsonSchemaPropertyOutputType)[keyof typeof ArrayJsonSchemaPropertyOutputType];

export const arrayJsonSchemaPropertyOutputType: core.serialization.Schema<
  any,
  ArrayJsonSchemaPropertyOutputType
> = core.serialization.stringLiteral('array');
