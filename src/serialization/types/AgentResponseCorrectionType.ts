import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { agentResponseCorrectionType } from '../../api/types/AgentResponseCorrectionType';

export const AgentResponseCorrectionType: core.serialization.Schema<
  AgentResponseCorrectionType.Raw,
  ElevenLabs.AgentResponseCorrectionType
> = agentResponseCorrectionType;

export declare namespace AgentResponseCorrectionType {
  export type Raw = 'agent_response_correction';
}
