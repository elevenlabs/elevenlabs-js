import * as core from '../../core';

export interface RemoveVoiceFromUserVoiceCollectionResponseModel {
  /** The ID of the voice collection. */
  collectionId: string;
  /** The ID of the voice that was removed. */
  voiceId: string;
}
/**
 * zurg schema for the RemoveVoiceFromUserVoiceCollectionResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const removeVoiceFromUserVoiceCollectionResponseModel: core.serialization.Schema<
  any,
  RemoveVoiceFromUserVoiceCollectionResponseModel
> = core.serialization.object({
  collectionId: core.serialization.property('collection_id', core.serialization.string()),
  voiceId: core.serialization.property('voice_id', core.serialization.string()),
});
export const removeVoiceFromUserVoiceCollectionResponseModelResponse =
  removeVoiceFromUserVoiceCollectionResponseModel;
export const removeVoiceFromUserVoiceCollectionResponseModelRequest =
  removeVoiceFromUserVoiceCollectionResponseModel;
