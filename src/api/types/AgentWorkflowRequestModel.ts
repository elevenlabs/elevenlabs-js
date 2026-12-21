import * as core from '../../core';
import { WorkflowEdgeModelInput, workflowEdgeModelInput } from './WorkflowEdgeModelInput';
import {
  AgentWorkflowRequestModelNodesValue,
  agentWorkflowRequestModelNodesValue,
} from './AgentWorkflowRequestModelNodesValue';

export interface AgentWorkflowRequestModel {
  edges?: Record<string, WorkflowEdgeModelInput>;
  nodes?: Record<string, AgentWorkflowRequestModelNodesValue>;
  /** Whether to prevent loops in the workflow execution. */
  preventSubagentLoops?: boolean;
}
/**
 * zurg schema for the AgentWorkflowRequestModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const agentWorkflowRequestModel: core.serialization.Schema<any, AgentWorkflowRequestModel> =
  core.serialization.object({
    edges: core.serialization
      .record(
        core.serialization.string(),
        core.serialization.lazy(() => workflowEdgeModelInput),
      )
      .optional(),
    nodes: core.serialization
      .record(
        core.serialization.string(),
        core.serialization.lazy(() => agentWorkflowRequestModelNodesValue),
      )
      .optional(),
    preventSubagentLoops: core.serialization.property(
      'prevent_subagent_loops',
      core.serialization.boolean().optional(),
    ),
  });
export const agentWorkflowRequestModelResponse = agentWorkflowRequestModel;
export const agentWorkflowRequestModelRequest = agentWorkflowRequestModel;
