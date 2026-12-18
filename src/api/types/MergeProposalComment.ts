import * as core from '../../core';

export interface MergeProposalComment {
  id: string;
  userId: string;
  body: string;
  createdAt: number;
}
/**
 * zurg schema for the MergeProposalComment model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const mergeProposalComment: core.serialization.Schema<any, MergeProposalComment> =
  core.serialization.object({
    id: core.serialization.string(),
    userId: core.serialization.property('user_id', core.serialization.string()),
    body: core.serialization.string(),
    createdAt: core.serialization.property('created_at', core.serialization.number()),
  });
export const mergeProposalCommentResponse = mergeProposalComment;
export const mergeProposalCommentRequest = mergeProposalComment;
