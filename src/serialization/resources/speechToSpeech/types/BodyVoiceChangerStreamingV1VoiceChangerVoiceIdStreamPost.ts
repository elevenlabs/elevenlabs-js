import type * as ElevenLabs from '../../../../api';
import * as core from '../../../../core';
import {
  bodyVoiceChangerStreamingV1VoiceChangerVoiceIdStreamPostRequest,
  bodyVoiceChangerStreamingV1VoiceChangerVoiceIdStreamPostResponse,
} from '../../../../api/resources/speechToSpeech/types/BodyVoiceChangerStreamingV1VoiceChangerVoiceIdStreamPost';
import type { SpeechToSpeechStreamRequestFileFormat } from './SpeechToSpeechStreamRequestFileFormat';
import type { SpeechToSpeechStreamRequestTargetAccent } from './SpeechToSpeechStreamRequestTargetAccent';
import type { SpeechToSpeechStreamRequestVoiceChangerMode } from './SpeechToSpeechStreamRequestVoiceChangerMode';

export const BodyVoiceChangerStreamingV1VoiceChangerVoiceIdStreamPost: core.serialization.Schema<
  BodyVoiceChangerStreamingV1VoiceChangerVoiceIdStreamPost.Raw,
  ElevenLabs.speechToSpeech.BodyVoiceChangerStreamingV1VoiceChangerVoiceIdStreamPost
> =
  bodyVoiceChangerStreamingV1VoiceChangerVoiceIdStreamPostResponse as unknown as core.serialization.Schema<
    BodyVoiceChangerStreamingV1VoiceChangerVoiceIdStreamPost.Raw,
    ElevenLabs.speechToSpeech.BodyVoiceChangerStreamingV1VoiceChangerVoiceIdStreamPost
  >;

export declare namespace BodyVoiceChangerStreamingV1VoiceChangerVoiceIdStreamPost {
  export interface Raw {
    audio: core.file.Uploadable;
    model_id?: string | null;
    voice_settings?: string | null;
    seed?: number | null;
    remove_background_noise?: boolean | null;
    file_format?: SpeechToSpeechStreamRequestFileFormat.Raw | null;
    voice_changer_mode?: SpeechToSpeechStreamRequestVoiceChangerMode.Raw | null;
    pitch_shift_semitones?: number | null;
    accent_strength?: number | null;
    melody_strength?: number | null;
    cadence_strength?: number | null;
    target_accent?: SpeechToSpeechStreamRequestTargetAccent.Raw | null;
  }
}
