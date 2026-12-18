import * as core from '../../core';

export interface AgentDeploymentResponse {
  /** Map of branch IDs to traffic percentages */
  trafficPercentageBranchIdMap?: Record<string, number>;
}
/**
 * zurg schema for the AgentDeploymentResponse model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const agentDeploymentResponse: core.serialization.Schema<any, AgentDeploymentResponse> =
  core.serialization.object({
    trafficPercentageBranchIdMap: core.serialization.property(
      'traffic_percentage_branch_id_map',
      core.serialization
        .record(core.serialization.string(), core.serialization.number())
        .optional(),
    ),
  });
export const agentDeploymentResponseResponse = agentDeploymentResponse;
export const agentDeploymentResponseRequest = agentDeploymentResponse;
