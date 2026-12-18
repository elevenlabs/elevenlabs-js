import * as core from '../../core';

export interface DeleteUserVoiceCollectionResponseModel {
  /** The ID of the deleted voice collection. */
  collectionId: string;
}
/**
 * zurg schema for the DeleteUserVoiceCollectionResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const deleteUserVoiceCollectionResponseModel: core.serialization.Schema<
  any,
  DeleteUserVoiceCollectionResponseModel
> = core.serialization.object({
  collectionId: core.serialization.property('collection_id', core.serialization.string()),
});
export const deleteUserVoiceCollectionResponseModelResponse =
  deleteUserVoiceCollectionResponseModel;
export const deleteUserVoiceCollectionResponseModelRequest = deleteUserVoiceCollectionResponseModel;
