import * as core from '../../core';

export interface EditVoiceResponseModel {
  /** The status of the voice edit request. If the request was successful, the status will be 'ok'. Otherwise an error message with status 500 will be returned. */
  status: string;
}
/**
 * zurg schema for the EditVoiceResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const editVoiceResponseModel: core.serialization.Schema<any, EditVoiceResponseModel> =
  core.serialization.object({
    status: core.serialization.string(),
  });
export const editVoiceResponseModelResponse = editVoiceResponseModel;
export const editVoiceResponseModelRequest = editVoiceResponseModel;
