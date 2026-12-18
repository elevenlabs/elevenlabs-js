import * as core from '../../core';

export const AgentMessagesPersistedAgentType = {
  Persisted: 'persisted',
} as const;

export type AgentMessagesPersistedAgentType =
  (typeof AgentMessagesPersistedAgentType)[keyof typeof AgentMessagesPersistedAgentType];

export const agentMessagesPersistedAgentType: core.serialization.Schema<
  any,
  AgentMessagesPersistedAgentType
> = core.serialization.stringLiteral('persisted');
