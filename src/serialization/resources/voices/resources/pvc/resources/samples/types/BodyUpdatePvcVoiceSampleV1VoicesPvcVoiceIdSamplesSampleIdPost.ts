import type * as ElevenLabs from '../../../../../../../../api';
import * as core from '../../../../../../../../core';
import {
  bodyUpdatePvcVoiceSampleV1VoicesPvcVoiceIdSamplesSampleIdPostRequest,
  bodyUpdatePvcVoiceSampleV1VoicesPvcVoiceIdSamplesSampleIdPostResponse,
} from '../../../../../../../../api/resources/voices/resources/pvc/resources/samples/types/BodyUpdatePvcVoiceSampleV1VoicesPvcVoiceIdSamplesSampleIdPost';

export const BodyUpdatePvcVoiceSampleV1VoicesPvcVoiceIdSamplesSampleIdPost: core.serialization.Schema<
  BodyUpdatePvcVoiceSampleV1VoicesPvcVoiceIdSamplesSampleIdPost.Raw,
  ElevenLabs.voices.pvc.samples.BodyUpdatePvcVoiceSampleV1VoicesPvcVoiceIdSamplesSampleIdPost
> = bodyUpdatePvcVoiceSampleV1VoicesPvcVoiceIdSamplesSampleIdPostResponse;

export declare namespace BodyUpdatePvcVoiceSampleV1VoicesPvcVoiceIdSamplesSampleIdPost {
  export interface Raw {
    remove_background_noise?: boolean | null;
    selected_speaker_ids?: string[] | null;
    trim_start_time?: number | null;
    trim_end_time?: number | null;
    file_name?: string | null;
  }
}
