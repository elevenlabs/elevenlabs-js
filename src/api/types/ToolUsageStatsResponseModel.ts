import * as core from '../../core';

export interface ToolUsageStatsResponseModel {
  /** The total number of calls to the tool */
  totalCalls?: number;
  avgLatencySecs: number;
}
/**
 * zurg schema for the ToolUsageStatsResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const toolUsageStatsResponseModel: core.serialization.Schema<
  any,
  ToolUsageStatsResponseModel
> = core.serialization.object({
  totalCalls: core.serialization.property('total_calls', core.serialization.number().optional()),
  avgLatencySecs: core.serialization.property('avg_latency_secs', core.serialization.number()),
});
export const toolUsageStatsResponseModelResponse = toolUsageStatsResponseModel;
export const toolUsageStatsResponseModelRequest = toolUsageStatsResponseModel;
