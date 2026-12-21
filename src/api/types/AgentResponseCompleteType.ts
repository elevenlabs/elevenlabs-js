import * as core from '../../core';

export const AgentResponseCompleteType = {
  AgentResponseComplete: 'agent_response_complete',
} as const;

export type AgentResponseCompleteType =
  (typeof AgentResponseCompleteType)[keyof typeof AgentResponseCompleteType];

export const agentResponseCompleteType: core.serialization.Schema<any, AgentResponseCompleteType> =
  core.serialization.stringLiteral('agent_response_complete');
