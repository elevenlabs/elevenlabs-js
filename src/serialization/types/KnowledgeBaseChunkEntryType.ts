import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { knowledgeBaseChunkEntryType } from '../../api/types/KnowledgeBaseChunkEntryType';

export const KnowledgeBaseChunkEntryType: core.serialization.Schema<
  KnowledgeBaseChunkEntryType.Raw,
  ElevenLabs.KnowledgeBaseChunkEntryType
> = knowledgeBaseChunkEntryType;

export declare namespace KnowledgeBaseChunkEntryType {
  export type Raw = 'chunk';
}
