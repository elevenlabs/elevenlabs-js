import * as core from '../../core';

export interface DependentBranchInfo {
  agentId: string;
  agentName: string;
  branchId: string;
  branchName: string;
  isMain: boolean;
}
/**
 * zurg schema for the DependentBranchInfo model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const dependentBranchInfo: core.serialization.Schema<any, DependentBranchInfo> =
  core.serialization.object({
    agentId: core.serialization.property('agent_id', core.serialization.string()),
    agentName: core.serialization.property('agent_name', core.serialization.string()),
    branchId: core.serialization.property('branch_id', core.serialization.string()),
    branchName: core.serialization.property('branch_name', core.serialization.string()),
    isMain: core.serialization.property('is_main', core.serialization.boolean()),
  });
export const dependentBranchInfoResponse = dependentBranchInfo;
export const dependentBranchInfoRequest = dependentBranchInfo;
