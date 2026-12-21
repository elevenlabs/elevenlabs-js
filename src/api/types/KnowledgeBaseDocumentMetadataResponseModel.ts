import * as core from '../../core';

export interface KnowledgeBaseDocumentMetadataResponseModel {
  createdAtUnixSecs: number;
  lastUpdatedAtUnixSecs: number;
  sizeBytes: number;
}
/**
 * zurg schema for the KnowledgeBaseDocumentMetadataResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const knowledgeBaseDocumentMetadataResponseModel: core.serialization.Schema<
  any,
  KnowledgeBaseDocumentMetadataResponseModel
> = core.serialization.object({
  createdAtUnixSecs: core.serialization.property(
    'created_at_unix_secs',
    core.serialization.number(),
  ),
  lastUpdatedAtUnixSecs: core.serialization.property(
    'last_updated_at_unix_secs',
    core.serialization.number(),
  ),
  sizeBytes: core.serialization.property('size_bytes', core.serialization.number()),
});
export const knowledgeBaseDocumentMetadataResponseModelResponse =
  knowledgeBaseDocumentMetadataResponseModel;
export const knowledgeBaseDocumentMetadataResponseModelRequest =
  knowledgeBaseDocumentMetadataResponseModel;
