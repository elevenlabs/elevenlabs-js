import * as core from '../../core';

export interface DeleteVoiceResponseModel {
  /** The status of the voice deletion request. If the request was successful, the status will be 'ok'. Otherwise an error message with status 500 will be returned. */
  status: string;
}
/**
 * zurg schema for the DeleteVoiceResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const deleteVoiceResponseModel: core.serialization.Schema<any, DeleteVoiceResponseModel> =
  core.serialization.object({
    status: core.serialization.string(),
  });
export const deleteVoiceResponseModelResponse = deleteVoiceResponseModel;
export const deleteVoiceResponseModelRequest = deleteVoiceResponseModel;
