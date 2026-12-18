import * as core from '../../core';

/**
 * A constant value to use for this property. Mutually exclusive with description, dynamic_variable, is_system_provided, and is_omitted.
 */
export type AnalysisPropertyConstantValue = string | number | number | boolean;

export const analysisPropertyConstantValue: core.serialization.Schema<
  any,
  AnalysisPropertyConstantValue
> = core.serialization.undiscriminatedUnion([
  core.serialization.string(),
  core.serialization.number(),
  core.serialization.number(),
  core.serialization.boolean(),
]);
export const analysisPropertyConstantValueResponse = analysisPropertyConstantValue;
export const analysisPropertyConstantValueRequest = analysisPropertyConstantValue;
