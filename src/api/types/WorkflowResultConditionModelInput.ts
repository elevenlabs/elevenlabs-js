import * as core from '../../core';

export interface WorkflowResultConditionModelInput {
  /** Optional human-readable label for the condition used throughout the UI. */
  label?: string;
  /** Whether all tools in the previously executed tool node were executed successfully. */
  successful: boolean;
}
/**
 * zurg schema for the WorkflowResultConditionModelInput model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const workflowResultConditionModelInput: core.serialization.Schema<
  any,
  WorkflowResultConditionModelInput
> = core.serialization.object({
  label: core.serialization.string().optional(),
  successful: core.serialization.boolean(),
});
export const workflowResultConditionModelInputResponse = workflowResultConditionModelInput;
export const workflowResultConditionModelInputRequest = workflowResultConditionModelInput;
