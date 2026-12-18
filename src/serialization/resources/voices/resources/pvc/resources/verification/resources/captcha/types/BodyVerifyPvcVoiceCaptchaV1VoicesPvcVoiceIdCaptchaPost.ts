import type * as ElevenLabs from '../../../../../../../../../../api';
import * as core from '../../../../../../../../../../core';
import {
  bodyVerifyPvcVoiceCaptchaV1VoicesPvcVoiceIdCaptchaPostRequest,
  bodyVerifyPvcVoiceCaptchaV1VoicesPvcVoiceIdCaptchaPostResponse,
} from '../../../../../../../../../../api/resources/voices/resources/pvc/resources/verification/resources/captcha/types/BodyVerifyPvcVoiceCaptchaV1VoicesPvcVoiceIdCaptchaPost';

export const BodyVerifyPvcVoiceCaptchaV1VoicesPvcVoiceIdCaptchaPost: core.serialization.Schema<
  BodyVerifyPvcVoiceCaptchaV1VoicesPvcVoiceIdCaptchaPost.Raw,
  ElevenLabs.voices.pvc.verification.captcha.BodyVerifyPvcVoiceCaptchaV1VoicesPvcVoiceIdCaptchaPost
> = bodyVerifyPvcVoiceCaptchaV1VoicesPvcVoiceIdCaptchaPostResponse;

export declare namespace BodyVerifyPvcVoiceCaptchaV1VoicesPvcVoiceIdCaptchaPost {
  export interface Raw {
    recording: core.file.Uploadable;
  }
}
