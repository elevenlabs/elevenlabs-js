import * as core from '../../../../../../core';

export interface BodyUpdateAMergeProposalV1ConvaiAgentsAgentIdMergeProposalsMergeProposalIdPatch {
  /** New title for the merge_proposal. */
  title?: string;
  /** New description for the merge_proposal. */
  description?: string;
  /** Replacement list of user IDs to request a review from. */
  requestedReviewerUserIds?: string[];
  /** When true, close the merge_proposal without merging. */
  close?: boolean;
}
/**
 * zurg schema for the BodyUpdateAMergeProposalV1ConvaiAgentsAgentIdMergeProposalsMergeProposalIdPatch model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const bodyUpdateAMergeProposalV1ConvaiAgentsAgentIdMergeProposalsMergeProposalIdPatch: core.serialization.Schema<
  any,
  BodyUpdateAMergeProposalV1ConvaiAgentsAgentIdMergeProposalsMergeProposalIdPatch
> = core.serialization.object({
  title: core.serialization.string().optional(),
  description: core.serialization.string().optional(),
  requestedReviewerUserIds: core.serialization.property(
    'requested_reviewer_user_ids',
    core.serialization.list(core.serialization.string()).optional(),
  ),
  close: core.serialization.boolean().optional(),
});
export const updateAMergeProposalV1ConvaiAgentsAgentIdMergeProposalsMergeProposalIdPatchResponse =
  bodyUpdateAMergeProposalV1ConvaiAgentsAgentIdMergeProposalsMergeProposalIdPatch;
export const updateAMergeProposalV1ConvaiAgentsAgentIdMergeProposalsMergeProposalIdPatchRequest =
  bodyUpdateAMergeProposalV1ConvaiAgentsAgentIdMergeProposalsMergeProposalIdPatch;
