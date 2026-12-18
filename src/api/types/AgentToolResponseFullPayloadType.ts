import * as core from '../../core';

export const AgentToolResponseFullPayloadType = {
  AgentToolResponseFullPayload: 'agent_tool_response_full_payload',
} as const;

export type AgentToolResponseFullPayloadType =
  (typeof AgentToolResponseFullPayloadType)[keyof typeof AgentToolResponseFullPayloadType];

export const agentToolResponseFullPayloadType: core.serialization.Schema<
  any,
  AgentToolResponseFullPayloadType
> = core.serialization.stringLiteral('agent_tool_response_full_payload');
