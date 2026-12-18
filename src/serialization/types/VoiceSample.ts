import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { voiceSampleRequest, voiceSampleResponse } from '../../api/types/VoiceSample';
import type { SpeakerSeparationResponseModel } from './SpeakerSeparationResponseModel';

export const VoiceSample: core.serialization.Schema<VoiceSample.Raw, ElevenLabs.VoiceSample> =
  voiceSampleResponse;

export declare namespace VoiceSample {
  export interface Raw {
    sample_id?: string | null;
    file_name?: string | null;
    mime_type?: string | null;
    size_bytes?: number | null;
    hash?: string | null;
    duration_secs?: number | null;
    remove_background_noise?: boolean | null;
    has_isolated_audio?: boolean | null;
    has_isolated_audio_preview?: boolean | null;
    speaker_separation?: SpeakerSeparationResponseModel.Raw | null;
    trim_start?: number | null;
    trim_end?: number | null;
  }
}
