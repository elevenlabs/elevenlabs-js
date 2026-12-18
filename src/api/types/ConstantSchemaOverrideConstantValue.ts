import * as core from '../../core';

/**
 * The constant value to use
 */
export type ConstantSchemaOverrideConstantValue =
  | string
  | number
  | number
  | boolean
  | unknown[]
  | Record<string, unknown>;

export const constantSchemaOverrideConstantValue: core.serialization.Schema<
  any,
  ConstantSchemaOverrideConstantValue
> = core.serialization.undiscriminatedUnion([
  core.serialization.string(),
  core.serialization.number(),
  core.serialization.number(),
  core.serialization.boolean(),
  core.serialization.list(core.serialization.unknown()),
  core.serialization.record(core.serialization.string(), core.serialization.unknown()),
]);
export const constantSchemaOverrideConstantValueResponse = constantSchemaOverrideConstantValue;
export const constantSchemaOverrideConstantValueRequest = constantSchemaOverrideConstantValue;
