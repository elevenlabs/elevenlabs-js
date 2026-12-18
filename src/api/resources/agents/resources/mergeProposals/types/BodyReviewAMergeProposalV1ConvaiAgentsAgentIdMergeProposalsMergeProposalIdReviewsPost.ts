import * as core from '../../../../../../core';
import {
  MergeProposalReviewState,
  mergeProposalReviewState,
} from '../../../../../types/MergeProposalReviewState';

export interface BodyReviewAMergeProposalV1ConvaiAgentsAgentIdMergeProposalsMergeProposalIdReviewsPost {
  state: MergeProposalReviewState;
  /** Optional comment to leave with the review. */
  comment?: string;
}
/**
 * zurg schema for the BodyReviewAMergeProposalV1ConvaiAgentsAgentIdMergeProposalsMergeProposalIdReviewsPost model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const bodyReviewAMergeProposalV1ConvaiAgentsAgentIdMergeProposalsMergeProposalIdReviewsPost: core.serialization.Schema<
  any,
  BodyReviewAMergeProposalV1ConvaiAgentsAgentIdMergeProposalsMergeProposalIdReviewsPost
> = core.serialization.object({
  state: core.serialization.lazy(() => mergeProposalReviewState),
  comment: core.serialization.string().optional(),
});
export const aMergeProposalV1ConvaiAgentsAgentIdMergeProposalsMergeProposalIdReviewsPostResponse =
  bodyReviewAMergeProposalV1ConvaiAgentsAgentIdMergeProposalsMergeProposalIdReviewsPost;
export const aMergeProposalV1ConvaiAgentsAgentIdMergeProposalsMergeProposalIdReviewsPostRequest =
  bodyReviewAMergeProposalV1ConvaiAgentsAgentIdMergeProposalsMergeProposalIdReviewsPost;
