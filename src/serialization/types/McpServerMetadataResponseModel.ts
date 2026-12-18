import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  mcpServerMetadataResponseModelRequest,
  mcpServerMetadataResponseModelResponse,
} from '../../api/types/McpServerMetadataResponseModel';

export const McpServerMetadataResponseModel: core.serialization.Schema<
  McpServerMetadataResponseModel.Raw,
  ElevenLabs.McpServerMetadataResponseModel
> = mcpServerMetadataResponseModelResponse;

export declare namespace McpServerMetadataResponseModel {
  export interface Raw {
    created_at: number;
    owner_user_id?: string | null;
  }
}
