import * as core from '../../core';

export interface WorkflowUnconditionalModelInput {
  /** Optional human-readable label for the condition used throughout the UI. */
  label?: string;
}
/**
 * zurg schema for the WorkflowUnconditionalModelInput model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const workflowUnconditionalModelInput: core.serialization.Schema<
  any,
  WorkflowUnconditionalModelInput
> = core.serialization.object({
  label: core.serialization.string().optional(),
});
export const workflowUnconditionalModelInputResponse = workflowUnconditionalModelInput;
export const workflowUnconditionalModelInputRequest = workflowUnconditionalModelInput;
