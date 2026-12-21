import * as core from '../../core';

export interface AddVoiceToUserVoiceCollectionResponseModel {
  /** The ID of the voice collection. */
  collectionId: string;
  /** The ID of the voice that was added. */
  voiceId: string;
}
/**
 * zurg schema for the AddVoiceToUserVoiceCollectionResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const addVoiceToUserVoiceCollectionResponseModel: core.serialization.Schema<
  any,
  AddVoiceToUserVoiceCollectionResponseModel
> = core.serialization.object({
  collectionId: core.serialization.property('collection_id', core.serialization.string()),
  voiceId: core.serialization.property('voice_id', core.serialization.string()),
});
export const addVoiceToUserVoiceCollectionResponseModelResponse =
  addVoiceToUserVoiceCollectionResponseModel;
export const addVoiceToUserVoiceCollectionResponseModelRequest =
  addVoiceToUserVoiceCollectionResponseModel;
