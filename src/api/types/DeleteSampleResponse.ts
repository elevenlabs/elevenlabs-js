import * as core from '../../core';

export interface DeleteSampleResponse {
  /** The status of the sample deletion request. If the request was successful, the status will be 'ok'. Otherwise an error message with status 500 will be returned. */
  status: string;
}
/**
 * zurg schema for the DeleteSampleResponse model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const deleteSampleResponse: core.serialization.Schema<any, DeleteSampleResponse> =
  core.serialization.object({
    status: core.serialization.string(),
  });
export const deleteSampleResponseResponse = deleteSampleResponse;
export const deleteSampleResponseRequest = deleteSampleResponse;
