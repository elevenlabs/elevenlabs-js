import * as core from '../../core';

export interface WorkflowToolEdgeStepModel {
  stepLatencySecs: number;
  edgeId: string;
  targetNodeId: string;
}
/**
 * zurg schema for the WorkflowToolEdgeStepModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const workflowToolEdgeStepModel: core.serialization.Schema<any, WorkflowToolEdgeStepModel> =
  core.serialization.object({
    stepLatencySecs: core.serialization.property('step_latency_secs', core.serialization.number()),
    edgeId: core.serialization.property('edge_id', core.serialization.string()),
    targetNodeId: core.serialization.property('target_node_id', core.serialization.string()),
  });
export const workflowToolEdgeStepModelResponse = workflowToolEdgeStepModel;
export const workflowToolEdgeStepModelRequest = workflowToolEdgeStepModel;
