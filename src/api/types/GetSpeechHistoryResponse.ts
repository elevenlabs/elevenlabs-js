import * as core from '../../core';
import { SpeechHistoryItemResponse, speechHistoryItemResponse } from './SpeechHistoryItemResponse';

export interface GetSpeechHistoryResponse {
  /** A list of speech history items. */
  history: SpeechHistoryItemResponse[];
  /** The ID of the last history item. */
  lastHistoryItemId?: string;
  /** Whether there are more history items to fetch. */
  hasMore: boolean;
  /** The timestamp of the last history item. */
  scannedUntil?: number;
}
/**
 * zurg schema for the GetSpeechHistoryResponse model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const getSpeechHistoryResponse: core.serialization.Schema<any, GetSpeechHistoryResponse> =
  core.serialization.object({
    history: core.serialization.list(core.serialization.lazy(() => speechHistoryItemResponse)),
    lastHistoryItemId: core.serialization.property(
      'last_history_item_id',
      core.serialization.string().optional(),
    ),
    hasMore: core.serialization.property('has_more', core.serialization.boolean()),
    scannedUntil: core.serialization.property(
      'scanned_until',
      core.serialization.number().optional(),
    ),
  });
export const getSpeechHistoryResponseResponse = getSpeechHistoryResponse;
export const getSpeechHistoryResponseRequest = getSpeechHistoryResponse;
