import * as core from '../../core';

export interface BodyCreateANewSpeakerV1DubbingResourceDubbingIdSpeakerPost {
  /** Name to attribute to this speaker. */
  speakerName?: string;
  /** Either the identifier of a voice from the ElevenLabs voice library, or one of ['track-clone', 'clip-clone']. */
  voiceId?: string;
  /** For models that support it, the voice similarity value to use. This will default to 0.65, with a valid range of [0.0, 1.0]. */
  voiceStability?: number;
  /** For models that support it, the voice similarity value to use. This will default to 1.0, with a valid range of [0.0, 1.0]. */
  voiceSimilarity?: number;
  /** For models that support it, the voice style value to use. This will default to 1.0, with a valid range of [0.0, 1.0]. */
  voiceStyle?: number;
}
/**
 * zurg schema for the BodyCreateANewSpeakerV1DubbingResourceDubbingIdSpeakerPost model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const bodyCreateANewSpeakerV1DubbingResourceDubbingIdSpeakerPost: core.serialization.Schema<
  any,
  BodyCreateANewSpeakerV1DubbingResourceDubbingIdSpeakerPost
> = core.serialization.object({
  speakerName: core.serialization.property('speaker_name', core.serialization.string().optional()),
  voiceId: core.serialization.property('voice_id', core.serialization.string().optional()),
  voiceStability: core.serialization.property(
    'voice_stability',
    core.serialization.number().optional(),
  ),
  voiceSimilarity: core.serialization.property(
    'voice_similarity',
    core.serialization.number().optional(),
  ),
  voiceStyle: core.serialization.property('voice_style', core.serialization.number().optional()),
});
export const bodyCreateANewSpeakerV1DubbingResourceDubbingIdSpeakerPostResponse =
  bodyCreateANewSpeakerV1DubbingResourceDubbingIdSpeakerPost;
export const bodyCreateANewSpeakerV1DubbingResourceDubbingIdSpeakerPostRequest =
  bodyCreateANewSpeakerV1DubbingResourceDubbingIdSpeakerPost;
