import * as core from '../../core';
import {
  KnowledgeBaseContentSearchResultDocument,
  knowledgeBaseContentSearchResultDocument,
} from './KnowledgeBaseContentSearchResultDocument';
import { SearchHighlightSegment, searchHighlightSegment } from './SearchHighlightSegment';

export interface KnowledgeBaseContentSearchResult {
  document: KnowledgeBaseContentSearchResultDocument;
  searchSnippet?: SearchHighlightSegment[];
  score: number;
}
/**
 * zurg schema for the KnowledgeBaseContentSearchResult model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const knowledgeBaseContentSearchResult: core.serialization.Schema<
  any,
  KnowledgeBaseContentSearchResult
> = core.serialization.object({
  document: core.serialization.lazy(() => knowledgeBaseContentSearchResultDocument),
  searchSnippet: core.serialization.property(
    'search_snippet',
    core.serialization.list(core.serialization.lazy(() => searchHighlightSegment)).optional(),
  ),
  score: core.serialization.number(),
});
export const knowledgeBaseContentSearchResultResponse = knowledgeBaseContentSearchResult;
export const knowledgeBaseContentSearchResultRequest = knowledgeBaseContentSearchResult;
