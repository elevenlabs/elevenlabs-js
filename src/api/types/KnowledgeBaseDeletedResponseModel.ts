import * as core from '../../core';

export interface KnowledgeBaseDeletedResponseModel {
  id: string;
}
/**
 * zurg schema for the KnowledgeBaseDeletedResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const knowledgeBaseDeletedResponseModel: core.serialization.Schema<
  any,
  KnowledgeBaseDeletedResponseModel
> = core.serialization.object({
  id: core.serialization.string(),
});
export const knowledgeBaseDeletedResponseModelResponse = knowledgeBaseDeletedResponseModel;
export const knowledgeBaseDeletedResponseModelRequest = knowledgeBaseDeletedResponseModel;
