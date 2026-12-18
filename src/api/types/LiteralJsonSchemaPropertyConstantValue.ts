import * as core from '../../core';

/**
 * A constant value to use for this property. Mutually exclusive with description, dynamic_variable, is_system_provided, and is_omitted.
 */
export type LiteralJsonSchemaPropertyConstantValue = string | number | number | boolean;

export const literalJsonSchemaPropertyConstantValue: core.serialization.Schema<
  any,
  LiteralJsonSchemaPropertyConstantValue
> = core.serialization.undiscriminatedUnion([
  core.serialization.string(),
  core.serialization.number(),
  core.serialization.number(),
  core.serialization.boolean(),
]);
export const literalJsonSchemaPropertyConstantValueResponse =
  literalJsonSchemaPropertyConstantValue;
export const literalJsonSchemaPropertyConstantValueRequest = literalJsonSchemaPropertyConstantValue;
