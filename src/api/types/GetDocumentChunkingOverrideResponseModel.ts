import * as core from '../../core';
import { ChunkingOverride, chunkingOverride } from './ChunkingOverride';

export interface GetDocumentChunkingOverrideResponseModel {
  /** ID of the document or folder whose chunking settings were read. */
  id: string;
  /** Override stored directly on this entity. Null means every setting is inherited. */
  chunkingOverride?: ChunkingOverride;
  effectiveChunkingOverride: ChunkingOverride;
  inheritedChunkingOverride: ChunkingOverride;
}
/**
 * zurg schema for the GetDocumentChunkingOverrideResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const getDocumentChunkingOverrideResponseModel: core.serialization.Schema<
  any,
  GetDocumentChunkingOverrideResponseModel
> = core.serialization.object({
  id: core.serialization.string(),
  chunkingOverride: core.serialization.property(
    'chunking_override',
    core.serialization.lazy(() => chunkingOverride).optional(),
  ),
  effectiveChunkingOverride: core.serialization.property(
    'effective_chunking_override',
    core.serialization.lazy(() => chunkingOverride),
  ),
  inheritedChunkingOverride: core.serialization.property(
    'inherited_chunking_override',
    core.serialization.lazy(() => chunkingOverride),
  ),
});
export const getDocumentChunkingOverrideResponseModelResponse =
  getDocumentChunkingOverrideResponseModel;
export const getDocumentChunkingOverrideResponseModelRequest =
  getDocumentChunkingOverrideResponseModel;
