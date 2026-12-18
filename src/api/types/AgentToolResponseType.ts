import * as core from '../../core';

export const AgentToolResponseType = {
  AgentToolResponse: 'agent_tool_response',
} as const;

export type AgentToolResponseType =
  (typeof AgentToolResponseType)[keyof typeof AgentToolResponseType];

export const agentToolResponseType: core.serialization.Schema<any, AgentToolResponseType> =
  core.serialization.stringLiteral('agent_tool_response');
