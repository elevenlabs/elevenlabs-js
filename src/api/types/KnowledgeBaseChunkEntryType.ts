import * as core from '../../core';

export const KnowledgeBaseChunkEntryType = {
  Chunk: 'chunk',
} as const;

export type KnowledgeBaseChunkEntryType =
  (typeof KnowledgeBaseChunkEntryType)[keyof typeof KnowledgeBaseChunkEntryType];

export const knowledgeBaseChunkEntryType: core.serialization.Schema<
  any,
  KnowledgeBaseChunkEntryType
> = core.serialization.stringLiteral('chunk');
