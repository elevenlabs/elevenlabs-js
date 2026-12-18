import * as core from '../../core';

export const MergeProposalStatus = {
  Open: 'open',
  Merged: 'merged',
  Closed: 'closed',
} as const;

export type MergeProposalStatus = (typeof MergeProposalStatus)[keyof typeof MergeProposalStatus];

export const mergeProposalStatus: core.serialization.Schema<any, MergeProposalStatus> =
  core.serialization.enum_(['open', 'merged', 'closed']);
