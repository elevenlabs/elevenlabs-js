import * as core from '../../core';

export const AgentTrustContext = {
  Unknown: 'unknown',
  Low: 'low',
  High: 'high',
} as const;

export type AgentTrustContext = (typeof AgentTrustContext)[keyof typeof AgentTrustContext];

export const agentTrustContext: core.serialization.Schema<any, AgentTrustContext> =
  core.serialization.enum_(['unknown', 'low', 'high']);
