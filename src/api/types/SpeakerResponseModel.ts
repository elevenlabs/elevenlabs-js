import * as core from '../../core';
import { UtteranceResponseModel, utteranceResponseModel } from './UtteranceResponseModel';

export interface SpeakerResponseModel {
  /** The ID of the speaker. */
  speakerId: string;
  /** The duration of the speaker segment in seconds. */
  durationSecs: number;
  /** The utterances of the speaker. */
  utterances?: UtteranceResponseModel[];
}
/**
 * zurg schema for the SpeakerResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const speakerResponseModel: core.serialization.Schema<any, SpeakerResponseModel> =
  core.serialization.object({
    speakerId: core.serialization.property('speaker_id', core.serialization.string()),
    durationSecs: core.serialization.property('duration_secs', core.serialization.number()),
    utterances: core.serialization
      .list(core.serialization.lazy(() => utteranceResponseModel))
      .optional(),
  });
export const speakerResponseModelResponse = speakerResponseModel;
export const speakerResponseModelRequest = speakerResponseModel;
