import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  knowledgeBaseChunkEntryRequest,
  knowledgeBaseChunkEntryResponse,
} from '../../api/types/KnowledgeBaseChunkEntry';
import type { KnowledgeBaseChunkEntryType } from './KnowledgeBaseChunkEntryType';

export const KnowledgeBaseChunkEntry: core.serialization.Schema<
  KnowledgeBaseChunkEntry.Raw,
  ElevenLabs.KnowledgeBaseChunkEntry
> = knowledgeBaseChunkEntryResponse as unknown as core.serialization.Schema<
  KnowledgeBaseChunkEntry.Raw,
  ElevenLabs.KnowledgeBaseChunkEntry
>;

export declare namespace KnowledgeBaseChunkEntry {
  export interface Raw {
    type: KnowledgeBaseChunkEntryType.Raw;
    document_id: string;
    content: string;
    source_url?: string | null;
  }
}
