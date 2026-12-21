import type * as ElevenLabs from '../../../../api';
import * as core from '../../../../core';
import {
  downloadBadRequestResponseRequest,
  downloadBadRequestResponseResponse,
} from '../../../../api/resources/history/types/DownloadBadRequestResponse';

export const DownloadBadRequestResponse: core.serialization.Schema<
  DownloadBadRequestResponse.Raw,
  ElevenLabs.history.DownloadBadRequestResponse
> = downloadBadRequestResponseResponse;

export declare namespace DownloadBadRequestResponse {
  export interface Raw {
    error?: string | null;
    message?: string | null;
  }
}
