import * as core from '../../core';
import {
  WorkflowResultConditionModelOutputType,
  workflowResultConditionModelOutputType,
} from './WorkflowResultConditionModelOutputType';

export interface WorkflowResultConditionModelOutput {
  /** Optional human-readable label for the condition used throughout the UI. */
  label?: string;
  type: 'result';
  /** Whether all tools in the previously executed tool node were executed successfully. */
  successful: boolean;
}
/**
 * zurg schema for the WorkflowResultConditionModelOutput model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const workflowResultConditionModelOutput: core.serialization.Schema<
  any,
  WorkflowResultConditionModelOutput
> = core.serialization.object({
  label: core.serialization.string().optional(),
  successful: core.serialization.boolean(),
}) as unknown as core.serialization.Schema<any, WorkflowResultConditionModelOutput>;
export const workflowResultConditionModelOutputResponse = workflowResultConditionModelOutput;
export const workflowResultConditionModelOutputRequest = workflowResultConditionModelOutput;
