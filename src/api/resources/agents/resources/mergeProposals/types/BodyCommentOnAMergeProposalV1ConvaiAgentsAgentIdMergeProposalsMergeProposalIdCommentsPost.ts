import * as core from '../../../../../../core';

export interface BodyCommentOnAMergeProposalV1ConvaiAgentsAgentIdMergeProposalsMergeProposalIdCommentsPost {
  /** The comment text. Markdown is supported. */
  body: string;
}
/**
 * zurg schema for the BodyCommentOnAMergeProposalV1ConvaiAgentsAgentIdMergeProposalsMergeProposalIdCommentsPost model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const bodyCommentOnAMergeProposalV1ConvaiAgentsAgentIdMergeProposalsMergeProposalIdCommentsPost: core.serialization.Schema<
  any,
  BodyCommentOnAMergeProposalV1ConvaiAgentsAgentIdMergeProposalsMergeProposalIdCommentsPost
> = core.serialization.object({
  body: core.serialization.string(),
});
export const aMergeProposalV1ConvaiAgentsAgentIdMergeProposalsMergeProposalIdCommentsPostResponse =
  bodyCommentOnAMergeProposalV1ConvaiAgentsAgentIdMergeProposalsMergeProposalIdCommentsPost;
export const aMergeProposalV1ConvaiAgentsAgentIdMergeProposalsMergeProposalIdCommentsPostRequest =
  bodyCommentOnAMergeProposalV1ConvaiAgentsAgentIdMergeProposalsMergeProposalIdCommentsPost;
