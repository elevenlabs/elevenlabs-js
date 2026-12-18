import * as core from '../../core';

export interface KnowledgeBaseSourceFileUrlResponseModel {
  /** Signed URL to download the source file directly */
  signedUrl: string;
}
/**
 * zurg schema for the KnowledgeBaseSourceFileUrlResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const knowledgeBaseSourceFileUrlResponseModel: core.serialization.Schema<
  any,
  KnowledgeBaseSourceFileUrlResponseModel
> = core.serialization.object({
  signedUrl: core.serialization.property('signed_url', core.serialization.string()),
});
export const knowledgeBaseSourceFileUrlResponseModelResponse =
  knowledgeBaseSourceFileUrlResponseModel;
export const knowledgeBaseSourceFileUrlResponseModelRequest =
  knowledgeBaseSourceFileUrlResponseModel;
