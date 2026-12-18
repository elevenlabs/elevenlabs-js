import * as core from '../../core';
import {
  WorkflowLlmConditionModelOutputType,
  workflowLlmConditionModelOutputType,
} from './WorkflowLlmConditionModelOutputType';

export interface WorkflowLlmConditionModelOutput {
  /** Optional human-readable label for the condition used throughout the UI. */
  label?: string;
  type: 'llm';
  /** Condition to evaluate */
  condition: string;
}
/**
 * zurg schema for the WorkflowLlmConditionModelOutput model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const workflowLlmConditionModelOutput: core.serialization.Schema<
  any,
  WorkflowLlmConditionModelOutput
> = core.serialization.object({
  label: core.serialization.string().optional(),
  condition: core.serialization.string(),
}) as unknown as core.serialization.Schema<any, WorkflowLlmConditionModelOutput>;
export const workflowLlmConditionModelOutputResponse = workflowLlmConditionModelOutput;
export const workflowLlmConditionModelOutputRequest = workflowLlmConditionModelOutput;
