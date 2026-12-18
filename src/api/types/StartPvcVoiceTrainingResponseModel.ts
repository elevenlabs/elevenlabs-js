import * as core from '../../core';

export interface StartPvcVoiceTrainingResponseModel {
  /** The status of the start PVC voice training request. If the request was successful, the status will be 'ok'. Otherwise an error message with status 500 will be returned. */
  status: string;
}
/**
 * zurg schema for the StartPvcVoiceTrainingResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const startPvcVoiceTrainingResponseModel: core.serialization.Schema<
  any,
  StartPvcVoiceTrainingResponseModel
> = core.serialization.object({
  status: core.serialization.string(),
});
export const startPvcVoiceTrainingResponseModelResponse = startPvcVoiceTrainingResponseModel;
export const startPvcVoiceTrainingResponseModelRequest = startPvcVoiceTrainingResponseModel;
