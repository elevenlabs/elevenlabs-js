import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  agentResponseMetadataClientEventDataRequest,
  agentResponseMetadataClientEventDataResponse,
} from '../../api/types/AgentResponseMetadataClientEventData';

export const AgentResponseMetadataClientEventData: core.serialization.Schema<
  AgentResponseMetadataClientEventData.Raw,
  ElevenLabs.AgentResponseMetadataClientEventData
> = agentResponseMetadataClientEventDataResponse;

export declare namespace AgentResponseMetadataClientEventData {
  export interface Raw {
    metadata: Record<string, unknown>;
    event_id: number;
  }
}
