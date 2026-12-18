import * as core from '../../../../core';

export interface DownloadHistoryRequest {
  /** A list of history items to download, you can get IDs of history items and other metadata using the GET https://api.elevenlabs.io/v1/history endpoint. */
  historyItemIds: string[];
  /** Output format to transcode the audio file, can be wav or default. */
  outputFormat?: string;
}
/**
 * zurg schema for the DownloadHistoryRequest model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const downloadHistoryRequest: core.serialization.Schema<any, DownloadHistoryRequest> =
  core.serialization.object({
    historyItemIds: core.serialization.property(
      'history_item_ids',
      core.serialization.list(core.serialization.string()),
    ),
    outputFormat: core.serialization.property(
      'output_format',
      core.serialization.string().optional(),
    ),
  });
export const downloadHistoryRequestResponse = downloadHistoryRequest;
export const downloadHistoryRequestRequest = downloadHistoryRequest;
