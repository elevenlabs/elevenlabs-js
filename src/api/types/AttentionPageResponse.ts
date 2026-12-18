import * as core from '../../core';
import { AttentionView, attentionView } from './AttentionView';

export interface AttentionPageResponse {
  attention: AttentionView[];
  nextCursor?: string;
  hasMore: boolean;
}
/**
 * zurg schema for the AttentionPageResponse model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const attentionPageResponse: core.serialization.Schema<any, AttentionPageResponse> =
  core.serialization.object({
    attention: core.serialization.list(core.serialization.lazy(() => attentionView)),
    nextCursor: core.serialization.property('next_cursor', core.serialization.string().optional()),
    hasMore: core.serialization.property('has_more', core.serialization.boolean()),
  });
export const attentionPageResponseResponse = attentionPageResponse;
export const attentionPageResponseRequest = attentionPageResponse;
