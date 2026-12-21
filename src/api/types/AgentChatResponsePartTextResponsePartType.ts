import * as core from '../../core';

export const AgentChatResponsePartTextResponsePartType = {
  Start: 'start',
  Delta: 'delta',
  Stop: 'stop',
} as const;

export type AgentChatResponsePartTextResponsePartType =
  (typeof AgentChatResponsePartTextResponsePartType)[keyof typeof AgentChatResponsePartTextResponsePartType];

export const agentChatResponsePartTextResponsePartType: core.serialization.Schema<
  any,
  AgentChatResponsePartTextResponsePartType
> = core.serialization.enum_(['start', 'delta', 'stop']);
