import * as core from '../../core';

export interface AgentVersionParents {
  inBranchParentId?: string;
  outOfBranchParentId?: string;
  mergedIntoBranchId?: string;
  mergedFromBranchId?: string;
  mergedFromVersionId?: string;
  rebasedFromVersionId?: string;
}
/**
 * zurg schema for the AgentVersionParents model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const agentVersionParents: core.serialization.Schema<any, AgentVersionParents> =
  core.serialization.object({
    inBranchParentId: core.serialization.property(
      'in_branch_parent_id',
      core.serialization.string().optional(),
    ),
    outOfBranchParentId: core.serialization.property(
      'out_of_branch_parent_id',
      core.serialization.string().optional(),
    ),
    mergedIntoBranchId: core.serialization.property(
      'merged_into_branch_id',
      core.serialization.string().optional(),
    ),
    mergedFromBranchId: core.serialization.property(
      'merged_from_branch_id',
      core.serialization.string().optional(),
    ),
    mergedFromVersionId: core.serialization.property(
      'merged_from_version_id',
      core.serialization.string().optional(),
    ),
    rebasedFromVersionId: core.serialization.property(
      'rebased_from_version_id',
      core.serialization.string().optional(),
    ),
  });
export const agentVersionParentsResponse = agentVersionParents;
export const agentVersionParentsRequest = agentVersionParents;
