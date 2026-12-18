import * as core from '../../core';

export interface AddVoiceResponseModel {
  /** The ID of the voice. */
  voiceId: string;
}
/**
 * zurg schema for the AddVoiceResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const addVoiceResponseModel: core.serialization.Schema<any, AddVoiceResponseModel> =
  core.serialization.object({
    voiceId: core.serialization.property('voice_id', core.serialization.string()),
  });
export const addVoiceResponseModelResponse = addVoiceResponseModel;
export const addVoiceResponseModelRequest = addVoiceResponseModel;
