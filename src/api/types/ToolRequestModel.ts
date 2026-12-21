import * as core from '../../core';
import {
  ToolRequestModelToolConfig,
  toolRequestModelToolConfig,
} from './ToolRequestModelToolConfig';
import {
  ToolResponseMockConfigInput,
  toolResponseMockConfigInput,
} from './ToolResponseMockConfigInput';

export interface ToolRequestModel {
  /** Configuration for the tool */
  toolConfig: ToolRequestModelToolConfig;
  /** Mock responses with optional parameter conditions. Evaluated top-to-bottom; first match wins. */
  responseMocks?: ToolResponseMockConfigInput[];
}
/**
 * zurg schema for the ToolRequestModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const toolRequestModel: core.serialization.Schema<any, ToolRequestModel> =
  core.serialization.object({
    toolConfig: core.serialization.property(
      'tool_config',
      core.serialization.lazy(() => toolRequestModelToolConfig),
    ),
    responseMocks: core.serialization.property(
      'response_mocks',
      core.serialization
        .list(core.serialization.lazy(() => toolResponseMockConfigInput))
        .optional(),
    ),
  });
export const toolRequestModelResponse = toolRequestModel;
export const toolRequestModelRequest = toolRequestModel;
