import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { knowledgeBaseSortBy } from '../../api/types/KnowledgeBaseSortBy';

export const KnowledgeBaseSortBy: core.serialization.Schema<
  KnowledgeBaseSortBy.Raw,
  ElevenLabs.KnowledgeBaseSortBy
> = knowledgeBaseSortBy;

export declare namespace KnowledgeBaseSortBy {
  export type Raw = 'name' | 'created_at' | 'updated_at' | 'size';
}
