import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  agentResponseMetadataRequest,
  agentResponseMetadataResponse,
} from '../../api/types/AgentResponseMetadata';
import type { AgentResponseMetadataAgentResponseMetadataEvent } from './AgentResponseMetadataAgentResponseMetadataEvent';
import type { AgentResponseMetadataType } from './AgentResponseMetadataType';

export const AgentResponseMetadata: core.serialization.Schema<
  AgentResponseMetadata.Raw,
  ElevenLabs.AgentResponseMetadata
> = agentResponseMetadataResponse;

export declare namespace AgentResponseMetadata {
  export interface Raw {
    agent_response_metadata_event: AgentResponseMetadataAgentResponseMetadataEvent.Raw;
    type?: AgentResponseMetadataType.Raw | null;
  }
}
