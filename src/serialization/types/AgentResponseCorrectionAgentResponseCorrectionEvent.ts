import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  agentResponseCorrectionAgentResponseCorrectionEventRequest,
  agentResponseCorrectionAgentResponseCorrectionEventResponse,
} from '../../api/types/AgentResponseCorrectionAgentResponseCorrectionEvent';

export const AgentResponseCorrectionAgentResponseCorrectionEvent: core.serialization.Schema<
  AgentResponseCorrectionAgentResponseCorrectionEvent.Raw,
  ElevenLabs.AgentResponseCorrectionAgentResponseCorrectionEvent
> = agentResponseCorrectionAgentResponseCorrectionEventResponse;

export declare namespace AgentResponseCorrectionAgentResponseCorrectionEvent {
  export interface Raw {
    original_agent_response: string;
    corrected_agent_response: string;
    event_id: number;
    response_id: string;
  }
}
