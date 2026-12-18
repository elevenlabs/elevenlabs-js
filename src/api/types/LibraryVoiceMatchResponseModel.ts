import * as core from '../../core';

/**
 * A Voice Library voice the uploaded audio matched, offered in place of the clone.
 */
export interface LibraryVoiceMatchResponseModel {
  /** The ID of the matched Voice Library voice. */
  libraryVoiceId: string;
  /** The public owner ID of the Voice Library voice. Pass it with library_voice_id to POST /v1/voices/add/{public_user_id}/{voice_id} to add the voice. */
  publicOwnerId: string;
}
/**
 * zurg schema for the LibraryVoiceMatchResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const libraryVoiceMatchResponseModel: core.serialization.Schema<
  any,
  LibraryVoiceMatchResponseModel
> = core.serialization.object({
  libraryVoiceId: core.serialization.property('library_voice_id', core.serialization.string()),
  publicOwnerId: core.serialization.property('public_owner_id', core.serialization.string()),
});
export const libraryVoiceMatchResponseModelResponse = libraryVoiceMatchResponseModel;
export const libraryVoiceMatchResponseModelRequest = libraryVoiceMatchResponseModel;
