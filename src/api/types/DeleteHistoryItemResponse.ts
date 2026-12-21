import * as core from '../../core';

export interface DeleteHistoryItemResponse {
  /** The status of the deletion request. If the request was successful, the status will be 'ok'. Otherwise an error message with http code 500 will be returned. */
  status: string;
}
/**
 * zurg schema for the DeleteHistoryItemResponse model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const deleteHistoryItemResponse: core.serialization.Schema<any, DeleteHistoryItemResponse> =
  core.serialization.object({
    status: core.serialization.string(),
  });
export const deleteHistoryItemResponseResponse = deleteHistoryItemResponse;
export const deleteHistoryItemResponseRequest = deleteHistoryItemResponse;
