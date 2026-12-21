import * as core from '../../core';

export interface BodyUpdateMetadataForASpeakerV1DubbingResourceDubbingIdSpeakerSpeakerIdPatch {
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
  /** Languages to apply these changes to. If empty, will apply to all languages. */
  languages?: string[];
}
/**
 * zurg schema for the BodyUpdateMetadataForASpeakerV1DubbingResourceDubbingIdSpeakerSpeakerIdPatch model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const bodyUpdateMetadataForASpeakerV1DubbingResourceDubbingIdSpeakerSpeakerIdPatch: core.serialization.Schema<
  any,
  BodyUpdateMetadataForASpeakerV1DubbingResourceDubbingIdSpeakerSpeakerIdPatch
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
  languages: core.serialization.list(core.serialization.string()).optional(),
});
export const bodyUpdateMetadataForASpeakerV1DubbingResourceDubbingIdSpeakerSpeakerIdPatchResponse =
  bodyUpdateMetadataForASpeakerV1DubbingResourceDubbingIdSpeakerSpeakerIdPatch;
export const bodyUpdateMetadataForASpeakerV1DubbingResourceDubbingIdSpeakerSpeakerIdPatchRequest =
  bodyUpdateMetadataForASpeakerV1DubbingResourceDubbingIdSpeakerSpeakerIdPatch;
