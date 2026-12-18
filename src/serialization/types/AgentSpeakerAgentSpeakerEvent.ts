import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  agentSpeakerAgentSpeakerEventRequest,
  agentSpeakerAgentSpeakerEventResponse,
} from '../../api/types/AgentSpeakerAgentSpeakerEvent';

export const AgentSpeakerAgentSpeakerEvent: core.serialization.Schema<
  AgentSpeakerAgentSpeakerEvent.Raw,
  ElevenLabs.AgentSpeakerAgentSpeakerEvent
> = agentSpeakerAgentSpeakerEventResponse;

export declare namespace AgentSpeakerAgentSpeakerEvent {
  export interface Raw {
    voice_id: string;
    event_id: number;
  }
}
