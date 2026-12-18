import * as core from '../../core';

/**
 * Tracks a dynamic variable update that occurred during tool execution.
 */
export interface DynamicVariableUpdateCommonModel {
  variableName: string;
  oldValue?: string;
  newValue: string;
  updatedAt: number;
  toolName: string;
  toolRequestId: string;
}
/**
 * zurg schema for the DynamicVariableUpdateCommonModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const dynamicVariableUpdateCommonModel: core.serialization.Schema<
  any,
  DynamicVariableUpdateCommonModel
> = core.serialization.object({
  variableName: core.serialization.property('variable_name', core.serialization.string()),
  oldValue: core.serialization.property('old_value', core.serialization.string().optional()),
  newValue: core.serialization.property('new_value', core.serialization.string()),
  updatedAt: core.serialization.property('updated_at', core.serialization.number()),
  toolName: core.serialization.property('tool_name', core.serialization.string()),
  toolRequestId: core.serialization.property('tool_request_id', core.serialization.string()),
});
export const dynamicVariableUpdateCommonModelResponse = dynamicVariableUpdateCommonModel;
export const dynamicVariableUpdateCommonModelRequest = dynamicVariableUpdateCommonModel;
