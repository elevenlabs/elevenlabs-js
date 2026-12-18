import * as core from '../../core';
import {
  GetKnowledgeBaseListResponseModelDocumentsItem,
  getKnowledgeBaseListResponseModelDocumentsItem,
} from './GetKnowledgeBaseListResponseModelDocumentsItem';

export interface GetKnowledgeBaseListResponseModel {
  documents: GetKnowledgeBaseListResponseModelDocumentsItem[];
  nextCursor?: string;
  hasMore: boolean;
}
/**
 * zurg schema for the GetKnowledgeBaseListResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const getKnowledgeBaseListResponseModel: core.serialization.Schema<
  any,
  GetKnowledgeBaseListResponseModel
> = core.serialization.object({
  documents: core.serialization.list(
    core.serialization.lazy(() => getKnowledgeBaseListResponseModelDocumentsItem),
  ),
  nextCursor: core.serialization.property('next_cursor', core.serialization.string().optional()),
  hasMore: core.serialization.property('has_more', core.serialization.boolean()),
});
export const getKnowledgeBaseListResponseModelResponse = getKnowledgeBaseListResponseModel;
export const getKnowledgeBaseListResponseModelRequest = getKnowledgeBaseListResponseModel;
