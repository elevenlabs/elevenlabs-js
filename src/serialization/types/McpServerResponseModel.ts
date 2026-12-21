import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  mcpServerResponseModelRequest,
  mcpServerResponseModelResponse,
} from '../../api/types/McpServerResponseModel';
import type { McpServerConfigOutput } from './McpServerConfigOutput';
import type { McpServerMetadataResponseModel } from './McpServerMetadataResponseModel';
import type { McpServerResponseModelDependentAgentsItem } from './McpServerResponseModelDependentAgentsItem';
import type { ResourceAccessInfo } from './ResourceAccessInfo';

export const McpServerResponseModel: core.serialization.Schema<
  McpServerResponseModel.Raw,
  ElevenLabs.McpServerResponseModel
> = mcpServerResponseModelResponse;

export declare namespace McpServerResponseModel {
  export interface Raw {
    id: string;
    config: McpServerConfigOutput.Raw;
    access_info?: ResourceAccessInfo.Raw | null;
    dependent_agents?: McpServerResponseModelDependentAgentsItem.Raw[] | null;
    metadata: McpServerMetadataResponseModel.Raw;
  }
}
