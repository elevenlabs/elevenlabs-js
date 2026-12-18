import * as core from '../../core';

export const AgentChatResponsePartType = {
  Start: 'start',
  Delta: 'delta',
  Stop: 'stop',
} as const;

export type AgentChatResponsePartType =
  (typeof AgentChatResponsePartType)[keyof typeof AgentChatResponsePartType];

export const agentChatResponsePartType: core.serialization.Schema<any, AgentChatResponsePartType> =
  core.serialization.enum_(['start', 'delta', 'stop']);
