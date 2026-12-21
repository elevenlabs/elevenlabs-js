import * as core from '../../core';

export interface ChunkingOverrideRequestModel {
  /** Maximum chunk size in tokens. Null inherits from ancestors or the embedding model default. */
  maxChunkSize?: number;
  /** Chunk overlap as a percentage of the final chunk size, applied after the chunk size is clamped to the embedding model. Null inherits from ancestors or the embedding model default. */
  overlapPercentage?: number;
  /** Custom text separators used when splitting. Null inherits from ancestors; an empty list clears inherited separators. */
  customSeparators?: string[];
}
/**
 * zurg schema for the ChunkingOverrideRequestModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const chunkingOverrideRequestModel: core.serialization.Schema<
  any,
  ChunkingOverrideRequestModel
> = core.serialization.object({
  maxChunkSize: core.serialization.property(
    'max_chunk_size',
    core.serialization.number().optional(),
  ),
  overlapPercentage: core.serialization.property(
    'overlap_percentage',
    core.serialization.number().optional(),
  ),
  customSeparators: core.serialization.property(
    'custom_separators',
    core.serialization.list(core.serialization.string()).optional(),
  ),
});
export const chunkingOverrideRequestModelResponse = chunkingOverrideRequestModel;
export const chunkingOverrideRequestModelRequest = chunkingOverrideRequestModel;
