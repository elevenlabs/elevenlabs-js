import * as core from '../../core';

export const MergeProposalReviewReviewerRole = {
  Admin: 'admin',
  Editor: 'editor',
  Commenter: 'commenter',
  Viewer: 'viewer',
} as const;

export type MergeProposalReviewReviewerRole =
  (typeof MergeProposalReviewReviewerRole)[keyof typeof MergeProposalReviewReviewerRole];

export const mergeProposalReviewReviewerRole: core.serialization.Schema<
  any,
  MergeProposalReviewReviewerRole
> = core.serialization.enum_(['admin', 'editor', 'commenter', 'viewer']);
