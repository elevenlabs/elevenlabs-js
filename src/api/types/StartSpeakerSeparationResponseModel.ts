import * as core from '../../core';

export interface StartSpeakerSeparationResponseModel {
  /** The status of the start speaker seperation request. If the request was successful, the status will be 'ok'. Otherwise an error message with status 500 will be returned. */
  status: string;
}
/**
 * zurg schema for the StartSpeakerSeparationResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const startSpeakerSeparationResponseModel: core.serialization.Schema<
  any,
  StartSpeakerSeparationResponseModel
> = core.serialization.object({
  status: core.serialization.string(),
});
export const startSpeakerSeparationResponseModelResponse = startSpeakerSeparationResponseModel;
export const startSpeakerSeparationResponseModelRequest = startSpeakerSeparationResponseModel;
