import type * as ElevenLabs from '../../../../../../../../api';
import * as core from '../../../../../../../../core';
import {
  bodyRequestManualVerificationV1VoicesPvcVoiceIdVerificationPostRequest,
  bodyRequestManualVerificationV1VoicesPvcVoiceIdVerificationPostResponse,
} from '../../../../../../../../api/resources/voices/resources/pvc/resources/verification/types/BodyRequestManualVerificationV1VoicesPvcVoiceIdVerificationPost';

export const BodyRequestManualVerificationV1VoicesPvcVoiceIdVerificationPost: core.serialization.Schema<
  BodyRequestManualVerificationV1VoicesPvcVoiceIdVerificationPost.Raw,
  ElevenLabs.voices.pvc.verification.BodyRequestManualVerificationV1VoicesPvcVoiceIdVerificationPost
> = bodyRequestManualVerificationV1VoicesPvcVoiceIdVerificationPostResponse;

export declare namespace BodyRequestManualVerificationV1VoicesPvcVoiceIdVerificationPost {
  export interface Raw {
    files: core.file.Uploadable[];
    extra_text?: string | null;
  }
}
