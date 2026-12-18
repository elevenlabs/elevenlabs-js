import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  toolUsageStatsResponseModelRequest,
  toolUsageStatsResponseModelResponse,
} from '../../api/types/ToolUsageStatsResponseModel';

export const ToolUsageStatsResponseModel: core.serialization.Schema<
  ToolUsageStatsResponseModel.Raw,
  ElevenLabs.ToolUsageStatsResponseModel
> = toolUsageStatsResponseModelResponse;

export declare namespace ToolUsageStatsResponseModel {
  export interface Raw {
    total_calls?: number | null;
    avg_latency_secs: number;
  }
}
