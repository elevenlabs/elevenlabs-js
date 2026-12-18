import * as core from '../../core';

export interface WorkflowToolMaxIterationsExceededStepModel {
  stepLatencySecs: number;
  maxIterations: number;
}
/**
 * zurg schema for the WorkflowToolMaxIterationsExceededStepModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const workflowToolMaxIterationsExceededStepModel: core.serialization.Schema<
  any,
  WorkflowToolMaxIterationsExceededStepModel
> = core.serialization.object({
  stepLatencySecs: core.serialization.property('step_latency_secs', core.serialization.number()),
  maxIterations: core.serialization.property('max_iterations', core.serialization.number()),
});
export const workflowToolMaxIterationsExceededStepModelResponse =
  workflowToolMaxIterationsExceededStepModel;
export const workflowToolMaxIterationsExceededStepModelRequest =
  workflowToolMaxIterationsExceededStepModel;
