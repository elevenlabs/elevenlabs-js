import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { knowledgeBaseToolResultModelEntriesItem } from '../../api/types/KnowledgeBaseToolResultModelEntriesItem';
import type { KnowledgeBaseToolResultModelEntriesItem } from './KnowledgeBaseToolResultModelEntriesItem';

export const KnowledgeBaseToolResultModelEntries: core.serialization.Schema<
  KnowledgeBaseToolResultModelEntries.Raw,
  ElevenLabs.KnowledgeBaseToolResultModelEntries
> = core.serialization.list(core.serialization.lazy(() => knowledgeBaseToolResultModelEntriesItem));

export declare namespace KnowledgeBaseToolResultModelEntries {
  export type Raw = KnowledgeBaseToolResultModelEntriesItem.Raw[];
}
