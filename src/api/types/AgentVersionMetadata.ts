import * as core from '../../core';
import { AgentVersionParents, agentVersionParents } from './AgentVersionParents';
import { ResourceAccessInfo, resourceAccessInfo } from './ResourceAccessInfo';

export interface AgentVersionMetadata {
  id: string;
  agentId: string;
  branchId: string;
  versionDescription: string;
  seqNoInBranch: number;
  timeCommittedSecs: number;
  parents: AgentVersionParents;
  accessInfo?: ResourceAccessInfo;
  /** For a merge into the main branch, the people who published the merged changes on the source branch (access_info is whoever ran the merge). Null when not recorded. */
  mergedAuthors?: ResourceAccessInfo[];
}
/**
 * zurg schema for the AgentVersionMetadata model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const agentVersionMetadata: core.serialization.Schema<any, AgentVersionMetadata> =
  core.serialization.object({
    id: core.serialization.string(),
    agentId: core.serialization.property('agent_id', core.serialization.string()),
    branchId: core.serialization.property('branch_id', core.serialization.string()),
    versionDescription: core.serialization.property(
      'version_description',
      core.serialization.string(),
    ),
    seqNoInBranch: core.serialization.property('seq_no_in_branch', core.serialization.number()),
    timeCommittedSecs: core.serialization.property(
      'time_committed_secs',
      core.serialization.number(),
    ),
    parents: core.serialization.lazy(() => agentVersionParents),
    accessInfo: core.serialization.property(
      'access_info',
      core.serialization.lazy(() => resourceAccessInfo).optional(),
    ),
    mergedAuthors: core.serialization.property(
      'merged_authors',
      core.serialization.list(core.serialization.lazy(() => resourceAccessInfo)).optional(),
    ),
  });
export const agentVersionMetadataResponse = agentVersionMetadata;
export const agentVersionMetadataRequest = agentVersionMetadata;
