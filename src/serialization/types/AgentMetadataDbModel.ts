import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  agentMetadataDbModelRequest,
  agentMetadataDbModelResponse,
} from '../../api/types/AgentMetadataDbModel';
import type { AgentDefinitionSource } from './AgentDefinitionSource';

export const AgentMetadataDbModel: core.serialization.Schema<
  AgentMetadataDbModel.Raw,
  ElevenLabs.AgentMetadataDbModel
> = agentMetadataDbModelResponse;

export declare namespace AgentMetadataDbModel {
  export interface Raw {
    created_at_unix_secs: number;
    updated_at_unix_secs: number;
    created_from?: AgentDefinitionSource.Raw | null;
    last_updated_from?: AgentDefinitionSource.Raw | null;
  }
}
