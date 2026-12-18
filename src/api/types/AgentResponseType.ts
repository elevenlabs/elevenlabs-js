import * as core from '../../core';

export const AgentResponseType = {
  Text: 'text',
  Voice: 'voice',
} as const;

export type AgentResponseType = (typeof AgentResponseType)[keyof typeof AgentResponseType];

export const agentResponseType: core.serialization.Schema<any, AgentResponseType> =
  core.serialization.enum_(['text', 'voice']);
