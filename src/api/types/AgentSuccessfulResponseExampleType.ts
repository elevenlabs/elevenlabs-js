import * as core from '../../core';

export const AgentSuccessfulResponseExampleType = {
  Success: 'success',
} as const;

export type AgentSuccessfulResponseExampleType =
  (typeof AgentSuccessfulResponseExampleType)[keyof typeof AgentSuccessfulResponseExampleType];

export const agentSuccessfulResponseExampleType: core.serialization.Schema<
  any,
  AgentSuccessfulResponseExampleType
> = core.serialization.stringLiteral('success');
