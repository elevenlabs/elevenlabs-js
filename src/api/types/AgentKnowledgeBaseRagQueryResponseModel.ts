import * as core from '../../core';
import { SearchStrategy, searchStrategy } from './SearchStrategy';
import {
  AgentKnowledgeBaseRagChunkResponseModel,
  agentKnowledgeBaseRagChunkResponseModel,
} from './AgentKnowledgeBaseRagChunkResponseModel';
import {
  AgentKnowledgeBaseRagDocumentResponseModel,
  agentKnowledgeBaseRagDocumentResponseModel,
} from './AgentKnowledgeBaseRagDocumentResponseModel';
import {
  AgentKnowledgeBaseRagListingResponseModel,
  agentKnowledgeBaseRagListingResponseModel,
} from './AgentKnowledgeBaseRagListingResponseModel';

export interface AgentKnowledgeBaseRagQueryResponseModel {
  strategy: SearchStrategy;
  /** Raw query used for retrieval (echoes the request query), or null for the cat and ls strategies. */
  retrievalQuery?: string;
  /** Ranked chunks the agent would retrieve with semantic or keyword search, after distance and length filtering. Empty for the cat and ls strategies. */
  chunks: AgentKnowledgeBaseRagChunkResponseModel[];
  /** Document read by the cat strategy, or null when the reference matched no document or another strategy ran. */
  document?: AgentKnowledgeBaseRagDocumentResponseModel;
  /** Entries listed by the ls strategy, or null when the reference matched nothing or another strategy ran. */
  listing?: AgentKnowledgeBaseRagListingResponseModel;
}
/**
 * zurg schema for the AgentKnowledgeBaseRagQueryResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const agentKnowledgeBaseRagQueryResponseModel: core.serialization.Schema<
  any,
  AgentKnowledgeBaseRagQueryResponseModel
> = core.serialization.object({
  strategy: core.serialization.lazy(() => searchStrategy),
  retrievalQuery: core.serialization.property(
    'retrieval_query',
    core.serialization.string().optional(),
  ),
  chunks: core.serialization.list(
    core.serialization.lazy(() => agentKnowledgeBaseRagChunkResponseModel),
  ),
  document: core.serialization.lazy(() => agentKnowledgeBaseRagDocumentResponseModel).optional(),
  listing: core.serialization.lazy(() => agentKnowledgeBaseRagListingResponseModel).optional(),
});
export const agentKnowledgeBaseRagQueryResponseModelResponse =
  agentKnowledgeBaseRagQueryResponseModel;
export const agentKnowledgeBaseRagQueryResponseModelRequest =
  agentKnowledgeBaseRagQueryResponseModel;
