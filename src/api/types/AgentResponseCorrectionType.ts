import * as core from '../../core';

export const AgentResponseCorrectionType = {
  AgentResponseCorrection: 'agent_response_correction',
} as const;

export type AgentResponseCorrectionType =
  (typeof AgentResponseCorrectionType)[keyof typeof AgentResponseCorrectionType];

export const agentResponseCorrectionType: core.serialization.Schema<
  any,
  AgentResponseCorrectionType
> = core.serialization.stringLiteral('agent_response_correction');
