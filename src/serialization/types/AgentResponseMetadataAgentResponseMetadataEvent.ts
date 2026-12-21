import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  agentResponseMetadataAgentResponseMetadataEventRequest,
  agentResponseMetadataAgentResponseMetadataEventResponse,
} from '../../api/types/AgentResponseMetadataAgentResponseMetadataEvent';

export const AgentResponseMetadataAgentResponseMetadataEvent: core.serialization.Schema<
  AgentResponseMetadataAgentResponseMetadataEvent.Raw,
  ElevenLabs.AgentResponseMetadataAgentResponseMetadataEvent
> = agentResponseMetadataAgentResponseMetadataEventResponse;

export declare namespace AgentResponseMetadataAgentResponseMetadataEvent {
  export interface Raw {
    metadata: Record<string, unknown>;
    event_id: number;
  }
}
