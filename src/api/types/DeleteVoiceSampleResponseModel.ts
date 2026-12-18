import * as core from '../../core';

export interface DeleteVoiceSampleResponseModel {
  /** The status of the voice sample deletion request. If the request was successful, the status will be 'ok'. Otherwise an error message with status 500 will be returned. */
  status: string;
}
/**
 * zurg schema for the DeleteVoiceSampleResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const deleteVoiceSampleResponseModel: core.serialization.Schema<
  any,
  DeleteVoiceSampleResponseModel
> = core.serialization.object({
  status: core.serialization.string(),
});
export const deleteVoiceSampleResponseModelResponse = deleteVoiceSampleResponseModel;
export const deleteVoiceSampleResponseModelRequest = deleteVoiceSampleResponseModel;
