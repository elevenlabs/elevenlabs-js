import * as core from '../../core';
import {
  WorkflowUnconditionalModelOutputType,
  workflowUnconditionalModelOutputType,
} from './WorkflowUnconditionalModelOutputType';

export interface WorkflowUnconditionalModelOutput {
  /** Optional human-readable label for the condition used throughout the UI. */
  label?: string;
  type: 'unconditional';
}
/**
 * zurg schema for the WorkflowUnconditionalModelOutput model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const workflowUnconditionalModelOutput: core.serialization.Schema<
  any,
  WorkflowUnconditionalModelOutput
> = core.serialization.object({
  label: core.serialization.string().optional(),
}) as unknown as core.serialization.Schema<any, WorkflowUnconditionalModelOutput>;
export const workflowUnconditionalModelOutputResponse = workflowUnconditionalModelOutput;
export const workflowUnconditionalModelOutputRequest = workflowUnconditionalModelOutput;
