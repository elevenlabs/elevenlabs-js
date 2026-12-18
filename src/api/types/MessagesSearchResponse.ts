import * as core from '../../core';
import { ListResponseMeta, listResponseMeta } from './ListResponseMeta';
import { MessagesSearchResult, messagesSearchResult } from './MessagesSearchResult';

export interface MessagesSearchResponse {
  meta?: ListResponseMeta;
  results: MessagesSearchResult[];
  /** Cursor for the next page of results */
  nextCursor?: string;
  /** Whether there are more results available */
  hasMore: boolean;
}
/**
 * zurg schema for the MessagesSearchResponse model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const messagesSearchResponse: core.serialization.Schema<any, MessagesSearchResponse> =
  core.serialization.object({
    meta: core.serialization.lazy(() => listResponseMeta).optional(),
    results: core.serialization.list(core.serialization.lazy(() => messagesSearchResult)),
    nextCursor: core.serialization.property('next_cursor', core.serialization.string().optional()),
    hasMore: core.serialization.property('has_more', core.serialization.boolean()),
  });
export const messagesSearchResponseResponse = messagesSearchResponse;
export const messagesSearchResponseRequest = messagesSearchResponse;
