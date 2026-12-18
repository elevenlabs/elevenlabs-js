import * as core from '../../core';
import { SearchHighlightSegment, searchHighlightSegment } from './SearchHighlightSegment';

/**
 * transcript_index: index of the message in the conversation transcript
chunk_text: text of the transcript; transcript messages if very long could have several chunks.
chunk_highlights: chunk_text split into matched/unmatched segments for highlighting.
    Only populated for keyword/text search, not semantic search.
score: similarity score of the message to the search query
 */
export interface MessagesSearchResult {
  conversationId: string;
  agentId: string;
  agentName?: string;
  transcriptIndex: number;
  chunkText: string;
  chunkHighlights?: SearchHighlightSegment[];
  score: number;
  conversationStartTimeUnixSecs: number;
}
/**
 * zurg schema for the MessagesSearchResult model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const messagesSearchResult: core.serialization.Schema<any, MessagesSearchResult> =
  core.serialization.object({
    conversationId: core.serialization.property('conversation_id', core.serialization.string()),
    agentId: core.serialization.property('agent_id', core.serialization.string()),
    agentName: core.serialization.property('agent_name', core.serialization.string().optional()),
    transcriptIndex: core.serialization.property('transcript_index', core.serialization.number()),
    chunkText: core.serialization.property('chunk_text', core.serialization.string()),
    chunkHighlights: core.serialization.property(
      'chunk_highlights',
      core.serialization.list(core.serialization.lazy(() => searchHighlightSegment)).optional(),
    ),
    score: core.serialization.number(),
    conversationStartTimeUnixSecs: core.serialization.property(
      'conversation_start_time_unix_secs',
      core.serialization.number(),
    ),
  });
export const messagesSearchResultResponse = messagesSearchResult;
export const messagesSearchResultRequest = messagesSearchResult;
