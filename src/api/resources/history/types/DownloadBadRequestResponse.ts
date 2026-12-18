import * as core from '../../../../core';

export interface DownloadBadRequestResponse {
  error?: string;
  message?: string;
}

export const downloadBadRequestResponse: core.serialization.Schema<
  any,
  DownloadBadRequestResponse
> = core.serialization.object({
  error: core.serialization.string().optional(),
  message: core.serialization.string().optional(),
});
export const downloadBadRequestResponseResponse = downloadBadRequestResponse;
export const downloadBadRequestResponseRequest = downloadBadRequestResponse;
