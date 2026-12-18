import * as core from '../../core';
import { MediaGenerationResponse, mediaGenerationResponse } from './MediaGenerationResponse';

/**
 * One page of the caller's generations, newest first.
 */
export interface MediaGenerationListResponse {
  /** The generations on this page, newest first. Each item has the same shape as the corresponding GET endpoint's response. */
  generations: MediaGenerationResponse[];
  /** Pass as `cursor` to fetch the next page. `null` when there is no further page. */
  nextCursor?: string;
  /** Whether more generations exist beyond this page. */
  hasMore?: boolean;
}
/**
 * zurg schema for the MediaGenerationListResponse model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const mediaGenerationListResponse: core.serialization.Schema<
  any,
  MediaGenerationListResponse
> = core.serialization.object({
  generations: core.serialization.list(core.serialization.lazy(() => mediaGenerationResponse)),
  nextCursor: core.serialization.property('next_cursor', core.serialization.string().optional()),
  hasMore: core.serialization.property('has_more', core.serialization.boolean().optional()),
});
export const mediaGenerationListResponseResponse = mediaGenerationListResponse;
export const mediaGenerationListResponseRequest = mediaGenerationListResponse;
