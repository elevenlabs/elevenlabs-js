import * as core from '../../../../../../core';

export interface BodyMergeAMergeProposalV1ConvaiAgentsAgentIdMergeProposalsMergeProposalIdMergePost {
  /** Whether to archive the source branch after merging. */
  archiveSourceBranch?: boolean;
  /** Keep the source branch's value for every conflict. */
  force?: boolean;
}
/**
 * zurg schema for the BodyMergeAMergeProposalV1ConvaiAgentsAgentIdMergeProposalsMergeProposalIdMergePost model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const bodyMergeAMergeProposalV1ConvaiAgentsAgentIdMergeProposalsMergeProposalIdMergePost: core.serialization.Schema<
  any,
  BodyMergeAMergeProposalV1ConvaiAgentsAgentIdMergeProposalsMergeProposalIdMergePost
> = core.serialization.object({
  archiveSourceBranch: core.serialization.property(
    'archive_source_branch',
    core.serialization.boolean().optional(),
  ),
  force: core.serialization.boolean().optional(),
});
export const aMergeProposalV1ConvaiAgentsAgentIdMergeProposalsMergeProposalIdMergePostResponse =
  bodyMergeAMergeProposalV1ConvaiAgentsAgentIdMergeProposalsMergeProposalIdMergePost;
export const aMergeProposalV1ConvaiAgentsAgentIdMergeProposalsMergeProposalIdMergePostRequest =
  bodyMergeAMergeProposalV1ConvaiAgentsAgentIdMergeProposalsMergeProposalIdMergePost;
