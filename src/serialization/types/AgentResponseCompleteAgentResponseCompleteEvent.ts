import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  agentResponseCompleteAgentResponseCompleteEventRequest,
  agentResponseCompleteAgentResponseCompleteEventResponse,
} from '../../api/types/AgentResponseCompleteAgentResponseCompleteEvent';

export const AgentResponseCompleteAgentResponseCompleteEvent: core.serialization.Schema<
  AgentResponseCompleteAgentResponseCompleteEvent.Raw,
  ElevenLabs.AgentResponseCompleteAgentResponseCompleteEvent
> = agentResponseCompleteAgentResponseCompleteEventResponse;

export declare namespace AgentResponseCompleteAgentResponseCompleteEvent {
  export interface Raw {
    event_id: number;
  }
}
