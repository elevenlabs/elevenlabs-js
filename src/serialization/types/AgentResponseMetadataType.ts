import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { agentResponseMetadataType } from '../../api/types/AgentResponseMetadataType';

export const AgentResponseMetadataType: core.serialization.Schema<
  AgentResponseMetadataType.Raw,
  ElevenLabs.AgentResponseMetadataType
> = agentResponseMetadataType;

export declare namespace AgentResponseMetadataType {
  export type Raw = 'agent_response_metadata';
}
