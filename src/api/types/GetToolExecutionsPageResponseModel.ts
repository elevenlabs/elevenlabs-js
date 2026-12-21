import * as core from '../../core';
import {
  ToolExecutionResponseModel,
  toolExecutionResponseModel,
} from './ToolExecutionResponseModel';

export interface GetToolExecutionsPageResponseModel {
  executions: ToolExecutionResponseModel[];
  nextCursor?: string;
  hasMore: boolean;
}
/**
 * zurg schema for the GetToolExecutionsPageResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const getToolExecutionsPageResponseModel: core.serialization.Schema<
  any,
  GetToolExecutionsPageResponseModel
> = core.serialization.object({
  executions: core.serialization.list(core.serialization.lazy(() => toolExecutionResponseModel)),
  nextCursor: core.serialization.property('next_cursor', core.serialization.string().optional()),
  hasMore: core.serialization.property('has_more', core.serialization.boolean()),
});
export const getToolExecutionsPageResponseModelResponse = getToolExecutionsPageResponseModel;
export const getToolExecutionsPageResponseModelRequest = getToolExecutionsPageResponseModel;
