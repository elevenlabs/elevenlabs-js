import * as core from '../../../../../../../../../../core';

export interface BodyVerifyPvcVoiceCaptchaV1VoicesPvcVoiceIdCaptchaPost {
  /** Audio recording of the user */
  recording: core.file.Uploadable;
}
/**
 * zurg schema for the BodyVerifyPvcVoiceCaptchaV1VoicesPvcVoiceIdCaptchaPost model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const bodyVerifyPvcVoiceCaptchaV1VoicesPvcVoiceIdCaptchaPost: core.serialization.Schema<
  any,
  BodyVerifyPvcVoiceCaptchaV1VoicesPvcVoiceIdCaptchaPost
> = core.serialization.object({
  recording: core.serialization.unknown() as unknown as core.serialization.Schema<
    core.file.Uploadable,
    core.file.Uploadable
  >,
});
export const bodyVerifyPvcVoiceCaptchaV1VoicesPvcVoiceIdCaptchaPostResponse =
  bodyVerifyPvcVoiceCaptchaV1VoicesPvcVoiceIdCaptchaPost;
export const bodyVerifyPvcVoiceCaptchaV1VoicesPvcVoiceIdCaptchaPostRequest =
  bodyVerifyPvcVoiceCaptchaV1VoicesPvcVoiceIdCaptchaPost;
