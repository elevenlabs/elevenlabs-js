import * as core from '../../core';

export const AgentSpeakerType = {
  AgentSpeaker: 'agent_speaker',
} as const;

export type AgentSpeakerType = (typeof AgentSpeakerType)[keyof typeof AgentSpeakerType];

export const agentSpeakerType: core.serialization.Schema<any, AgentSpeakerType> =
  core.serialization.stringLiteral('agent_speaker');
