import * as core from '../../core';
import {
  LibraryVoiceMatchResponseModel,
  libraryVoiceMatchResponseModel,
} from './LibraryVoiceMatchResponseModel';

export interface AddVoiceIvcResponseModel {
  /** The ID of the newly created voice. */
  voiceId: string;
  /** Whether the voice requires verification */
  requiresVerification: boolean;
  /** Set when the samples match a protected voice that is available in the Voice Library. The new voice requires verification before use; adding the library voice is the alternative. */
  libraryVoiceMatch?: LibraryVoiceMatchResponseModel;
}
/**
 * zurg schema for the AddVoiceIvcResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const addVoiceIvcResponseModel: core.serialization.Schema<any, AddVoiceIvcResponseModel> =
  core.serialization.object({
    voiceId: core.serialization.property('voice_id', core.serialization.string()),
    requiresVerification: core.serialization.property(
      'requires_verification',
      core.serialization.boolean(),
    ),
    libraryVoiceMatch: core.serialization.property(
      'library_voice_match',
      core.serialization.lazy(() => libraryVoiceMatchResponseModel).optional(),
    ),
  });
export const addVoiceIvcResponseModelResponse = addVoiceIvcResponseModel;
export const addVoiceIvcResponseModelRequest = addVoiceIvcResponseModel;
