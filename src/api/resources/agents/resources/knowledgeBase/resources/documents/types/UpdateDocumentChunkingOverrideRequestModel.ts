import * as core from '../../../../../../../../core';
import {
  ChunkingOverrideRequestModel,
  chunkingOverrideRequestModel,
} from '../../../../../../../types/ChunkingOverrideRequestModel';

export interface UpdateDocumentChunkingOverrideRequestModel {
  /** RAG chunking override for a document or folder. Null clears the override so ancestors and embedding model defaults apply. */
  chunkingOverride?: ChunkingOverrideRequestModel;
}
/**
 * zurg schema for the UpdateDocumentChunkingOverrideRequestModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const updateDocumentChunkingOverrideRequestModel: core.serialization.Schema<
  any,
  UpdateDocumentChunkingOverrideRequestModel
> = core.serialization.object({
  chunkingOverride: core.serialization.property(
    'chunking_override',
    core.serialization.lazy(() => chunkingOverrideRequestModel).optional(),
  ),
});
export const updateDocumentChunkingOverrideRequestModelResponse =
  updateDocumentChunkingOverrideRequestModel;
export const updateDocumentChunkingOverrideRequestModelRequest =
  updateDocumentChunkingOverrideRequestModel;
