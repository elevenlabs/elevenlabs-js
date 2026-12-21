import * as core from '../../core';
import { ChunkingOverride, chunkingOverride } from './ChunkingOverride';

export interface UpdateDocumentChunkingOverrideResponseModel {
  /** ID of the document or folder whose chunking override was updated. */
  id: string;
  /** The resulting chunking override. Null means the entity inherits from ancestors or the embedding model default. */
  chunkingOverride?: ChunkingOverride;
  /** Whether the effective configuration changed and background reindexing was queued. */
  reindexQueued: boolean;
}
/**
 * zurg schema for the UpdateDocumentChunkingOverrideResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const updateDocumentChunkingOverrideResponseModel: core.serialization.Schema<
  any,
  UpdateDocumentChunkingOverrideResponseModel
> = core.serialization.object({
  id: core.serialization.string(),
  chunkingOverride: core.serialization.property(
    'chunking_override',
    core.serialization.lazy(() => chunkingOverride).optional(),
  ),
  reindexQueued: core.serialization.property('reindex_queued', core.serialization.boolean()),
});
export const updateDocumentChunkingOverrideResponseModelResponse =
  updateDocumentChunkingOverrideResponseModel;
export const updateDocumentChunkingOverrideResponseModelRequest =
  updateDocumentChunkingOverrideResponseModel;
