import * as core from '../../core';

/**
 * Structured rationale for test condition results containing individual failure/success reasons.
 */
export interface TestConditionRationaleCommonModel {
  /** List of individual parameter evaluation messages or reasons */
  messages?: string[];
  /** High-level summary of the evaluation result */
  summary?: string;
}
/**
 * zurg schema for the TestConditionRationaleCommonModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const testConditionRationaleCommonModel: core.serialization.Schema<
  any,
  TestConditionRationaleCommonModel
> = core.serialization.object({
  messages: core.serialization.list(core.serialization.string()).optional(),
  summary: core.serialization.string().optional(),
});
export const testConditionRationaleCommonModelResponse = testConditionRationaleCommonModel;
export const testConditionRationaleCommonModelRequest = testConditionRationaleCommonModel;
