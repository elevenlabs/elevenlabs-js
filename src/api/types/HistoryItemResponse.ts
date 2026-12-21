import * as core from '../../core';

export interface HistoryItemResponse {
  state?: unknown;
  voiceCategory?: unknown;
}
/**
 * zurg schema for the HistoryItemResponse model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const historyItemResponse: core.serialization.Schema<any, HistoryItemResponse> =
  core.serialization.object({
    state: core.serialization.unknown().optional(),
    voiceCategory: core.serialization.property(
      'voice_category',
      core.serialization.unknown().optional(),
    ),
  });
export const historyItemResponseResponse = historyItemResponse;
export const historyItemResponseRequest = historyItemResponse;
