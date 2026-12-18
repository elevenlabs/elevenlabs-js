import * as core from '../../../../../../../../core';

export interface BodyAddSamplesToPvcVoiceV1VoicesPvcVoiceIdSamplesPost {
  /** Audio files used to create the voice. */
  files: core.file.Uploadable[];
  /** If set will remove background noise for voice samples using our audio isolation model. If the samples do not include background noise, it can make the quality worse. */
  removeBackgroundNoise?: boolean;
}
/**
 * zurg schema for the BodyAddSamplesToPvcVoiceV1VoicesPvcVoiceIdSamplesPost model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const bodyAddSamplesToPvcVoiceV1VoicesPvcVoiceIdSamplesPost: core.serialization.Schema<
  any,
  BodyAddSamplesToPvcVoiceV1VoicesPvcVoiceIdSamplesPost
> = core.serialization.object({
  files: core.serialization.list(
    core.serialization.unknown() as unknown as core.serialization.Schema<
      core.file.Uploadable,
      core.file.Uploadable
    >,
  ),
  removeBackgroundNoise: core.serialization.property(
    'remove_background_noise',
    core.serialization.boolean().optional(),
  ),
});
export const bodyAddSamplesToPvcVoiceV1VoicesPvcVoiceIdSamplesPostResponse =
  bodyAddSamplesToPvcVoiceV1VoicesPvcVoiceIdSamplesPost;
export const bodyAddSamplesToPvcVoiceV1VoicesPvcVoiceIdSamplesPostRequest =
  bodyAddSamplesToPvcVoiceV1VoicesPvcVoiceIdSamplesPost;
