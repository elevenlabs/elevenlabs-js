import * as core from '../../core';

export interface KnowledgeBaseFolderPathSegmentResponseModel {
  id: string;
  name?: string;
}
/**
 * zurg schema for the KnowledgeBaseFolderPathSegmentResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const knowledgeBaseFolderPathSegmentResponseModel: core.serialization.Schema<
  any,
  KnowledgeBaseFolderPathSegmentResponseModel
> = core.serialization.object({
  id: core.serialization.string(),
  name: core.serialization.string().optional(),
});
export const knowledgeBaseFolderPathSegmentResponseModelResponse =
  knowledgeBaseFolderPathSegmentResponseModel;
export const knowledgeBaseFolderPathSegmentResponseModelRequest =
  knowledgeBaseFolderPathSegmentResponseModel;
