import * as core from '../../core';

export const MergeProposalReviewState = {
  Approved: 'approved',
  ChangesRequested: 'changes_requested',
} as const;

export type MergeProposalReviewState =
  (typeof MergeProposalReviewState)[keyof typeof MergeProposalReviewState];

export const mergeProposalReviewState: core.serialization.Schema<any, MergeProposalReviewState> =
  core.serialization.enum_(['approved', 'changes_requested']);
