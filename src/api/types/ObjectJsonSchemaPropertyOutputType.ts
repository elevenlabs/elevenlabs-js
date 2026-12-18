import * as core from '../../core';

export const ObjectJsonSchemaPropertyOutputType = {
  Object: 'object',
} as const;

export type ObjectJsonSchemaPropertyOutputType =
  (typeof ObjectJsonSchemaPropertyOutputType)[keyof typeof ObjectJsonSchemaPropertyOutputType];

export const objectJsonSchemaPropertyOutputType: core.serialization.Schema<
  any,
  ObjectJsonSchemaPropertyOutputType
> = core.serialization.stringLiteral('object');
