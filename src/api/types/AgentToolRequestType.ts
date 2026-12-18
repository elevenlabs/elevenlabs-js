import * as core from '../../core';

export const AgentToolRequestType = {
  AgentToolRequest: 'agent_tool_request',
} as const;

export type AgentToolRequestType = (typeof AgentToolRequestType)[keyof typeof AgentToolRequestType];

export const agentToolRequestType: core.serialization.Schema<any, AgentToolRequestType> =
  core.serialization.stringLiteral('agent_tool_request');
