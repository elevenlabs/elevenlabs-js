import type * as ElevenLabs from '../../../../../../../../api';
import * as core from '../../../../../../../../core';
import {
  bodyAddSamplesToPvcVoiceV1VoicesPvcVoiceIdSamplesPostRequest,
  bodyAddSamplesToPvcVoiceV1VoicesPvcVoiceIdSamplesPostResponse,
} from '../../../../../../../../api/resources/voices/resources/pvc/resources/samples/types/BodyAddSamplesToPvcVoiceV1VoicesPvcVoiceIdSamplesPost';

export const BodyAddSamplesToPvcVoiceV1VoicesPvcVoiceIdSamplesPost: core.serialization.Schema<
  BodyAddSamplesToPvcVoiceV1VoicesPvcVoiceIdSamplesPost.Raw,
  ElevenLabs.voices.pvc.samples.BodyAddSamplesToPvcVoiceV1VoicesPvcVoiceIdSamplesPost
> = bodyAddSamplesToPvcVoiceV1VoicesPvcVoiceIdSamplesPostResponse;

export declare namespace BodyAddSamplesToPvcVoiceV1VoicesPvcVoiceIdSamplesPost {
  export interface Raw {
    files: core.file.Uploadable[];
    remove_background_noise?: boolean | null;
  }
}
