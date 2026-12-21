import * as core from '../../core';

export const ObjectJsonSchemaPropertyInputType = {
  Object: 'object',
} as const;

export type ObjectJsonSchemaPropertyInputType =
  (typeof ObjectJsonSchemaPropertyInputType)[keyof typeof ObjectJsonSchemaPropertyInputType];

export const objectJsonSchemaPropertyInputType: core.serialization.Schema<
  any,
  ObjectJsonSchemaPropertyInputType
> = core.serialization.stringLiteral('object');
