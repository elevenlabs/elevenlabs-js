import * as core from '../../../../../../core';

export interface BodyCreateAMergeProposalV1ConvaiAgentsAgentIdMergeProposalsPost {
  /** Branch whose changes should be merged. */
  sourceBranchId: string;
  /** Branch that should receive the changes. */
  targetBranchId: string;
  /** Short title for the merge_proposal. */
  title: string;
  /** Optional longer description for reviewers. */
  description?: string;
  /** User IDs to request a review from. */
  requestedReviewerUserIds?: string[];
  /** Issue of this agent that the merge_proposal resolves. Merging it resolves the issue if still open. */
  issueId?: string;
  /** Deprecated: use `issue_id`. */
  triageTicketId?: string;
}
/**
 * zurg schema for the BodyCreateAMergeProposalV1ConvaiAgentsAgentIdMergeProposalsPost model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const bodyCreateAMergeProposalV1ConvaiAgentsAgentIdMergeProposalsPost: core.serialization.Schema<
  any,
  BodyCreateAMergeProposalV1ConvaiAgentsAgentIdMergeProposalsPost
> = core.serialization.object({
  sourceBranchId: core.serialization.property('source_branch_id', core.serialization.string()),
  targetBranchId: core.serialization.property('target_branch_id', core.serialization.string()),
  title: core.serialization.string(),
  description: core.serialization.string().optional(),
  requestedReviewerUserIds: core.serialization.property(
    'requested_reviewer_user_ids',
    core.serialization.list(core.serialization.string()).optional(),
  ),
  issueId: core.serialization.property('issue_id', core.serialization.string().optional()),
  triageTicketId: core.serialization.property(
    'triage_ticket_id',
    core.serialization.string().optional(),
  ),
});
export const bodyCreateAMergeProposalV1ConvaiAgentsAgentIdMergeProposalsPostResponse =
  bodyCreateAMergeProposalV1ConvaiAgentsAgentIdMergeProposalsPost;
export const bodyCreateAMergeProposalV1ConvaiAgentsAgentIdMergeProposalsPostRequest =
  bodyCreateAMergeProposalV1ConvaiAgentsAgentIdMergeProposalsPost;
