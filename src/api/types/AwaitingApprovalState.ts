import * as core from '../../core';

export const AwaitingApprovalState = {
  AwaitingApproval: 'awaiting_approval',
} as const;

export type AwaitingApprovalState =
  (typeof AwaitingApprovalState)[keyof typeof AwaitingApprovalState];

export const awaitingApprovalState: core.serialization.Schema<any, AwaitingApprovalState> =
  core.serialization.stringLiteral('awaiting_approval');
