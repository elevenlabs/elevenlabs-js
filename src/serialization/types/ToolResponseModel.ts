import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  toolResponseModelRequest,
  toolResponseModelResponse,
} from '../../api/types/ToolResponseModel';
import type { ResourceAccessInfo } from './ResourceAccessInfo';
import type { ToolResponseMockConfigOutput } from './ToolResponseMockConfigOutput';
import type { ToolResponseModelToolConfig } from './ToolResponseModelToolConfig';
import type { ToolUsageStatsResponseModel } from './ToolUsageStatsResponseModel';

export const ToolResponseModel: core.serialization.Schema<
  ToolResponseModel.Raw,
  ElevenLabs.ToolResponseModel
> = toolResponseModelResponse;

export declare namespace ToolResponseModel {
  export interface Raw {
    id: string;
    tool_config: ToolResponseModelToolConfig.Raw;
    access_info: ResourceAccessInfo.Raw;
    usage_stats: ToolUsageStatsResponseModel.Raw;
    response_mocks?: ToolResponseMockConfigOutput.Raw[] | null;
  }
}
