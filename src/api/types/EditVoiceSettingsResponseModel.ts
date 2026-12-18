import * as core from '../../core';

export interface EditVoiceSettingsResponseModel {
  /** The status of the voice settings edit request. If the request was successful, the status will be 'ok'. Otherwise an error message with status 500 will be returned. */
  status: string;
}
/**
 * zurg schema for the EditVoiceSettingsResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const editVoiceSettingsResponseModel: core.serialization.Schema<
  any,
  EditVoiceSettingsResponseModel
> = core.serialization.object({
  status: core.serialization.string(),
});
export const editVoiceSettingsResponseModelResponse = editVoiceSettingsResponseModel;
export const editVoiceSettingsResponseModelRequest = editVoiceSettingsResponseModel;
