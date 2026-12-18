import * as core from '../../core';
import { MergeProposalReviewState, mergeProposalReviewState } from './MergeProposalReviewState';
import {
  MergeProposalReviewReviewerRole,
  mergeProposalReviewReviewerRole,
} from './MergeProposalReviewReviewerRole';

export interface MergeProposalReview {
  userId: string;
  state: MergeProposalReviewState;
  submittedAt: number;
  comment?: string;
  reviewerRole?: MergeProposalReviewReviewerRole;
}
/**
 * zurg schema for the MergeProposalReview model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const mergeProposalReview: core.serialization.Schema<any, MergeProposalReview> =
  core.serialization.object({
    userId: core.serialization.property('user_id', core.serialization.string()),
    state: core.serialization.lazy(() => mergeProposalReviewState),
    submittedAt: core.serialization.property('submitted_at', core.serialization.number()),
    comment: core.serialization.string().optional(),
    reviewerRole: core.serialization.property(
      'reviewer_role',
      core.serialization.lazy(() => mergeProposalReviewReviewerRole).optional(),
    ),
  });
export const mergeProposalReviewResponse = mergeProposalReview;
export const mergeProposalReviewRequest = mergeProposalReview;
