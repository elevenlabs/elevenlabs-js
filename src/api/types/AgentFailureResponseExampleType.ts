import * as core from '../../core';

export const AgentFailureResponseExampleType = {
  Failure: 'failure',
} as const;

export type AgentFailureResponseExampleType =
  (typeof AgentFailureResponseExampleType)[keyof typeof AgentFailureResponseExampleType];

export const agentFailureResponseExampleType: core.serialization.Schema<
  any,
  AgentFailureResponseExampleType
> = core.serialization.stringLiteral('failure');
