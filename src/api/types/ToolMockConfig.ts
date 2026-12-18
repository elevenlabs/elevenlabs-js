import * as core from '../../core';

export interface ToolMockConfig {
  defaultReturnValue?: string;
  defaultIsError?: boolean;
}
/**
 * zurg schema for the ToolMockConfig model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const toolMockConfig: core.serialization.Schema<any, ToolMockConfig> =
  core.serialization.object({
    defaultReturnValue: core.serialization.property(
      'default_return_value',
      core.serialization.string().optional(),
    ),
    defaultIsError: core.serialization.property(
      'default_is_error',
      core.serialization.boolean().optional(),
    ),
  });
export const toolMockConfigResponse = toolMockConfig;
export const toolMockConfigRequest = toolMockConfig;
