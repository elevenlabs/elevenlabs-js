import * as core from '../../core';
import {
  KnowledgeBaseContentSearchResult,
  knowledgeBaseContentSearchResult,
} from './KnowledgeBaseContentSearchResult';

export interface KnowledgeBaseContentSearchResponseModel {
  results: KnowledgeBaseContentSearchResult[];
  nextCursor?: string;
}
/**
 * zurg schema for the KnowledgeBaseContentSearchResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const knowledgeBaseContentSearchResponseModel: core.serialization.Schema<
  any,
  KnowledgeBaseContentSearchResponseModel
> = core.serialization.object({
  results: core.serialization.list(core.serialization.lazy(() => knowledgeBaseContentSearchResult)),
  nextCursor: core.serialization.property('next_cursor', core.serialization.string().optional()),
});
export const knowledgeBaseContentSearchResponseModelResponse =
  knowledgeBaseContentSearchResponseModel;
export const knowledgeBaseContentSearchResponseModelRequest =
  knowledgeBaseContentSearchResponseModel;
