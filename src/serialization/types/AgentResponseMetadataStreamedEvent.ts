import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  agentResponseMetadataStreamedEventRequest,
  agentResponseMetadataStreamedEventResponse,
} from '../../api/types/AgentResponseMetadataStreamedEvent';
import type { AgentResponseMetadataClientEventData } from './AgentResponseMetadataClientEventData';

export const AgentResponseMetadataStreamedEvent: core.serialization.Schema<
  AgentResponseMetadataStreamedEvent.Raw,
  ElevenLabs.AgentResponseMetadataStreamedEvent
> = agentResponseMetadataStreamedEventResponse;

export declare namespace AgentResponseMetadataStreamedEvent {
  export interface Raw {
    agent_response_metadata_event: AgentResponseMetadataClientEventData.Raw;
  }
}
