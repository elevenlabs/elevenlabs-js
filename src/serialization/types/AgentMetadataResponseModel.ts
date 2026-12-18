import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  agentMetadataResponseModelRequest,
  agentMetadataResponseModelResponse,
} from '../../api/types/AgentMetadataResponseModel';

export const AgentMetadataResponseModel: core.serialization.Schema<
  AgentMetadataResponseModel.Raw,
  ElevenLabs.AgentMetadataResponseModel
> = agentMetadataResponseModelResponse;

export declare namespace AgentMetadataResponseModel {
  export interface Raw {
    created_at_unix_secs: number;
    updated_at_unix_secs: number;
  }
}
