import * as core from '../../core';

/**
 * An agent (and optional branch) that participated in the call, in first-seen transcript order.
 */
export interface VisitedAgentRef {
  agentId: string;
  branchId?: string;
}
/**
 * zurg schema for the VisitedAgentRef model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const visitedAgentRef: core.serialization.Schema<any, VisitedAgentRef> =
  core.serialization.object({
    agentId: core.serialization.property('agent_id', core.serialization.string()),
    branchId: core.serialization.property('branch_id', core.serialization.string().optional()),
  });
export const visitedAgentRefResponse = visitedAgentRef;
export const visitedAgentRefRequest = visitedAgentRef;
