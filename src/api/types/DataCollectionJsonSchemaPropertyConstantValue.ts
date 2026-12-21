import * as core from '../../core';

/**
 * A constant value to use for this property. Mutually exclusive with description, dynamic_variable, is_system_provided, and is_omitted.
 */
export type DataCollectionJsonSchemaPropertyConstantValue = string | number | number | boolean;

export const dataCollectionJsonSchemaPropertyConstantValue: core.serialization.Schema<
  any,
  DataCollectionJsonSchemaPropertyConstantValue
> = core.serialization.undiscriminatedUnion([
  core.serialization.string(),
  core.serialization.number(),
  core.serialization.number(),
  core.serialization.boolean(),
]);
export const dataCollectionJsonSchemaPropertyConstantValueResponse =
  dataCollectionJsonSchemaPropertyConstantValue;
export const dataCollectionJsonSchemaPropertyConstantValueRequest =
  dataCollectionJsonSchemaPropertyConstantValue;
