import * as core from '../../core';
import {
  ToolResponseModelToolConfig,
  toolResponseModelToolConfig,
} from './ToolResponseModelToolConfig';
import { ResourceAccessInfo, resourceAccessInfo } from './ResourceAccessInfo';
import {
  ToolUsageStatsResponseModel,
  toolUsageStatsResponseModel,
} from './ToolUsageStatsResponseModel';
import {
  ToolResponseMockConfigOutput,
  toolResponseMockConfigOutput,
} from './ToolResponseMockConfigOutput';

export interface ToolResponseModel {
  id: string;
  /** The type of tool */
  toolConfig: ToolResponseModelToolConfig;
  accessInfo: ResourceAccessInfo;
  usageStats: ToolUsageStatsResponseModel;
  /** Mock responses with optional parameter conditions. Evaluated top-to-bottom; first match wins. */
  responseMocks?: ToolResponseMockConfigOutput[];
}
/**
 * zurg schema for the ToolResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const toolResponseModel: core.serialization.Schema<any, ToolResponseModel> =
  core.serialization.object({
    id: core.serialization.string(),
    toolConfig: core.serialization.property(
      'tool_config',
      core.serialization.lazy(() => toolResponseModelToolConfig),
    ),
    accessInfo: core.serialization.property(
      'access_info',
      core.serialization.lazy(() => resourceAccessInfo),
    ),
    usageStats: core.serialization.property(
      'usage_stats',
      core.serialization.lazy(() => toolUsageStatsResponseModel),
    ),
    responseMocks: core.serialization.property(
      'response_mocks',
      core.serialization
        .list(core.serialization.lazy(() => toolResponseMockConfigOutput))
        .optional(),
    ),
  });
export const toolResponseModelResponse = toolResponseModel;
export const toolResponseModelRequest = toolResponseModel;
