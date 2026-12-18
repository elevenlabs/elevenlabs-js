import * as core from '../../core';

export const AgentResponseMetadataType = {
  AgentResponseMetadata: 'agent_response_metadata',
} as const;

export type AgentResponseMetadataType =
  (typeof AgentResponseMetadataType)[keyof typeof AgentResponseMetadataType];

export const agentResponseMetadataType: core.serialization.Schema<any, AgentResponseMetadataType> =
  core.serialization.stringLiteral('agent_response_metadata');
