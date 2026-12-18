import * as core from '../../core';

export interface DeleteDubbingResponseModel {
  /** The status of the dubbing project. If the request was successful, the status will be 'ok'. Otherwise an error message with status 500 will be returned. */
  status: string;
}
/**
 * zurg schema for the DeleteDubbingResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const deleteDubbingResponseModel: core.serialization.Schema<
  any,
  DeleteDubbingResponseModel
> = core.serialization.object({
  status: core.serialization.string(),
});
export const deleteDubbingResponseModelResponse = deleteDubbingResponseModel;
export const deleteDubbingResponseModelRequest = deleteDubbingResponseModel;
