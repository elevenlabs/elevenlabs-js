import * as core from '../../core';
import { WorkflowEdgeModelOutput, workflowEdgeModelOutput } from './WorkflowEdgeModelOutput';
import {
  AgentWorkflowResponseModelNodesValue,
  agentWorkflowResponseModelNodesValue,
} from './AgentWorkflowResponseModelNodesValue';

export interface AgentWorkflowResponseModel {
  edges: Record<string, WorkflowEdgeModelOutput>;
  nodes: Record<string, AgentWorkflowResponseModelNodesValue>;
  /** Whether to prevent loops in the workflow execution. */
  preventSubagentLoops: boolean;
}
/**
 * zurg schema for the AgentWorkflowResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const agentWorkflowResponseModel: core.serialization.Schema<
  any,
  AgentWorkflowResponseModel
> = core.serialization.object({
  edges: core.serialization.record(
    core.serialization.string(),
    core.serialization.lazy(() => workflowEdgeModelOutput),
  ),
  nodes: core.serialization.record(
    core.serialization.string(),
    core.serialization.lazy(() => agentWorkflowResponseModelNodesValue),
  ),
  preventSubagentLoops: core.serialization.property(
    'prevent_subagent_loops',
    core.serialization.boolean(),
  ),
});
export const agentWorkflowResponseModelResponse = agentWorkflowResponseModel;
export const agentWorkflowResponseModelRequest = agentWorkflowResponseModel;
