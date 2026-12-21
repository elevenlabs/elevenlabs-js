import * as core from '../../../../../../../../core';

export interface BodyUpdatePvcVoiceSampleV1VoicesPvcVoiceIdSamplesSampleIdPost {
  /** If set will remove background noise for voice samples using our audio isolation model. If the samples do not include background noise, it can make the quality worse. */
  removeBackgroundNoise?: boolean;
  /** Speaker IDs to be used for PVC training. Make sure you send all the speaker IDs you want to use for PVC training in one request because the last request will override the previous ones. */
  selectedSpeakerIds?: string[];
  /** The start time of the audio to be used for PVC training. Time should be in milliseconds */
  trimStartTime?: number;
  /** The end time of the audio to be used for PVC training. Time should be in milliseconds */
  trimEndTime?: number;
  /** The name of the audio file to be used for PVC training. */
  fileName?: string;
}
/**
 * zurg schema for the BodyUpdatePvcVoiceSampleV1VoicesPvcVoiceIdSamplesSampleIdPost model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const bodyUpdatePvcVoiceSampleV1VoicesPvcVoiceIdSamplesSampleIdPost: core.serialization.Schema<
  any,
  BodyUpdatePvcVoiceSampleV1VoicesPvcVoiceIdSamplesSampleIdPost
> = core.serialization.object({
  removeBackgroundNoise: core.serialization.property(
    'remove_background_noise',
    core.serialization.boolean().optional(),
  ),
  selectedSpeakerIds: core.serialization.property(
    'selected_speaker_ids',
    core.serialization.list(core.serialization.string()).optional(),
  ),
  trimStartTime: core.serialization.property(
    'trim_start_time',
    core.serialization.number().optional(),
  ),
  trimEndTime: core.serialization.property('trim_end_time', core.serialization.number().optional()),
  fileName: core.serialization.property('file_name', core.serialization.string().optional()),
});
export const bodyUpdatePvcVoiceSampleV1VoicesPvcVoiceIdSamplesSampleIdPostResponse =
  bodyUpdatePvcVoiceSampleV1VoicesPvcVoiceIdSamplesSampleIdPost;
export const bodyUpdatePvcVoiceSampleV1VoicesPvcVoiceIdSamplesSampleIdPostRequest =
  bodyUpdatePvcVoiceSampleV1VoicesPvcVoiceIdSamplesSampleIdPost;
