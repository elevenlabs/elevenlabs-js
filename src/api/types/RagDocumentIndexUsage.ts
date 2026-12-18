import * as core from '../../core';

export interface RagDocumentIndexUsage {
  usedBytes: number;
}
/**
 * zurg schema for the RagDocumentIndexUsage model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const ragDocumentIndexUsage: core.serialization.Schema<any, RagDocumentIndexUsage> =
  core.serialization.object({
    usedBytes: core.serialization.property('used_bytes', core.serialization.number()),
  });
export const ragDocumentIndexUsageResponse = ragDocumentIndexUsage;
export const ragDocumentIndexUsageRequest = ragDocumentIndexUsage;
