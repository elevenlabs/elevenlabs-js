import type * as ElevenLabs from '../../../../api';
import * as core from '../../../../core';
import {
  downloadHistoryRequestRequest,
  downloadHistoryRequestResponse,
} from '../../../../api/resources/history/types/DownloadHistoryRequest';

export const DownloadHistoryRequest: core.serialization.Schema<
  DownloadHistoryRequest.Raw,
  ElevenLabs.history.DownloadHistoryRequest
> = downloadHistoryRequestResponse;

export declare namespace DownloadHistoryRequest {
  export interface Raw {
    history_item_ids: string[];
    output_format?: string | null;
  }
}
