import * as core from '../../core';

export interface ChunkingOverride {
  /** Maximum chunk size in tokens. Null uses the inherited value. */
  maxChunkSize?: number;
  /** Chunk overlap as a percentage of the chunk size. Null uses the inherited value. */
  overlapPercentage?: number;
  /** Custom text separators used when splitting. Null uses the inherited value. */
  customSeparators?: string[];
}
/**
 * zurg schema for the ChunkingOverride model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const chunkingOverride: core.serialization.Schema<any, ChunkingOverride> =
  core.serialization.object({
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
export const chunkingOverrideResponse = chunkingOverride;
export const chunkingOverrideRequest = chunkingOverride;
