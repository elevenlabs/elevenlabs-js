import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  agentResponseCorrectionRequest,
  agentResponseCorrectionResponse,
} from '../../api/types/AgentResponseCorrection';
import type { AgentResponseCorrectionAgentResponseCorrectionEvent } from './AgentResponseCorrectionAgentResponseCorrectionEvent';
import type { AgentResponseCorrectionType } from './AgentResponseCorrectionType';

export const AgentResponseCorrection: core.serialization.Schema<
  AgentResponseCorrection.Raw,
  ElevenLabs.AgentResponseCorrection
> = agentResponseCorrectionResponse;

export declare namespace AgentResponseCorrection {
  export interface Raw {
    agent_response_correction_event: AgentResponseCorrectionAgentResponseCorrectionEvent.Raw;
    type?: AgentResponseCorrectionType.Raw | null;
  }
}
