import * as core from '../../core';

export const MergeProposalCloseReason = {
  Withdrawn: 'withdrawn',
  Rejected: 'rejected',
  BranchArchived: 'branch_archived',
} as const;

export type MergeProposalCloseReason =
  (typeof MergeProposalCloseReason)[keyof typeof MergeProposalCloseReason];

export const mergeProposalCloseReason: core.serialization.Schema<any, MergeProposalCloseReason> =
  core.serialization.enum_(['withdrawn', 'rejected', 'branch_archived']);
