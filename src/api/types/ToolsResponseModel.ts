import * as core from '../../core';
import { ToolResponseModel, toolResponseModel } from './ToolResponseModel';

export interface ToolsResponseModel {
  tools: ToolResponseModel[];
  nextCursor?: string;
  hasMore: boolean;
}
/**
 * zurg schema for the ToolsResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const toolsResponseModel: core.serialization.Schema<any, ToolsResponseModel> =
  core.serialization.object({
    tools: core.serialization.list(core.serialization.lazy(() => toolResponseModel)),
    nextCursor: core.serialization.property('next_cursor', core.serialization.string().optional()),
    hasMore: core.serialization.property('has_more', core.serialization.boolean()),
  });
export const toolsResponseModelResponse = toolsResponseModel;
export const toolsResponseModelRequest = toolsResponseModel;
