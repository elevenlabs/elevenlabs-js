import * as core from '../../core';

export interface AgentBranchBasicInfo {
  id: string;
  name: string;
}
/**
 * zurg schema for the AgentBranchBasicInfo model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const agentBranchBasicInfo: core.serialization.Schema<any, AgentBranchBasicInfo> =
  core.serialization.object({
    id: core.serialization.string(),
    name: core.serialization.string(),
  });
export const agentBranchBasicInfoResponse = agentBranchBasicInfo;
export const agentBranchBasicInfoRequest = agentBranchBasicInfo;
