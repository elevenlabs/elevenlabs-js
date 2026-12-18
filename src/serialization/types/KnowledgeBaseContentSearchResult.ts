import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  knowledgeBaseContentSearchResultRequest,
  knowledgeBaseContentSearchResultResponse,
} from '../../api/types/KnowledgeBaseContentSearchResult';
import type { KnowledgeBaseContentSearchResultDocument } from './KnowledgeBaseContentSearchResultDocument';
import type { SearchHighlightSegment } from './SearchHighlightSegment';

export const KnowledgeBaseContentSearchResult: core.serialization.Schema<
  KnowledgeBaseContentSearchResult.Raw,
  ElevenLabs.KnowledgeBaseContentSearchResult
> = knowledgeBaseContentSearchResultResponse;

export declare namespace KnowledgeBaseContentSearchResult {
  export interface Raw {
    document: KnowledgeBaseContentSearchResultDocument.Raw;
    search_snippet?: SearchHighlightSegment.Raw[] | null;
    score: number;
  }
}
