import * as core from '../../core';

export interface RagChunkMetadata {
  documentId: string;
  chunkId: string;
  vectorDistance: number;
}
/**
 * zurg schema for the RagChunkMetadata model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const ragChunkMetadata: core.serialization.Schema<any, RagChunkMetadata> =
  core.serialization.object({
    documentId: core.serialization.property('document_id', core.serialization.string()),
    chunkId: core.serialization.property('chunk_id', core.serialization.string()),
    vectorDistance: core.serialization.property('vector_distance', core.serialization.number()),
  });
export const ragChunkMetadataResponse = ragChunkMetadata;
export const ragChunkMetadataRequest = ragChunkMetadata;
