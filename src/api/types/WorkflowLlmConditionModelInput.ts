import * as core from '../../core';

export interface WorkflowLlmConditionModelInput {
  /** Optional human-readable label for the condition used throughout the UI. */
  label?: string;
  /** Condition to evaluate */
  condition: string;
}
/**
 * zurg schema for the WorkflowLlmConditionModelInput model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const workflowLlmConditionModelInput: core.serialization.Schema<
  any,
  WorkflowLlmConditionModelInput
> = core.serialization.object({
  label: core.serialization.string().optional(),
  condition: core.serialization.string(),
});
export const workflowLlmConditionModelInputResponse = workflowLlmConditionModelInput;
export const workflowLlmConditionModelInputRequest = workflowLlmConditionModelInput;
