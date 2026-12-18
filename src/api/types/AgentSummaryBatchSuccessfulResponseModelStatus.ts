import * as core from '../../core';

export const AgentSummaryBatchSuccessfulResponseModelStatus = {
  Success: 'success',
} as const;

export type AgentSummaryBatchSuccessfulResponseModelStatus =
  (typeof AgentSummaryBatchSuccessfulResponseModelStatus)[keyof typeof AgentSummaryBatchSuccessfulResponseModelStatus];

export const agentSummaryBatchSuccessfulResponseModelStatus: core.serialization.Schema<
  any,
  AgentSummaryBatchSuccessfulResponseModelStatus
> = core.serialization.stringLiteral('success');
