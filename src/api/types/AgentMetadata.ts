import * as core from '../../core';

export interface AgentMetadata {
  agentId: string;
  branchId?: string;
  workflowNodeId?: string;
  versionId?: string;
}
/**
 * zurg schema for the AgentMetadata model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const agentMetadata: core.serialization.Schema<any, AgentMetadata> =
  core.serialization.object({
    agentId: core.serialization.property('agent_id', core.serialization.string()),
    branchId: core.serialization.property('branch_id', core.serialization.string().optional()),
    workflowNodeId: core.serialization.property(
      'workflow_node_id',
      core.serialization.string().optional(),
    ),
    versionId: core.serialization.property('version_id', core.serialization.string().optional()),
  });
export const agentMetadataResponse = agentMetadata;
export const agentMetadataRequest = agentMetadata;
