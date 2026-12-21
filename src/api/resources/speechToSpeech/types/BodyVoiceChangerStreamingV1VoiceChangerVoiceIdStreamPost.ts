import * as core from '../../../../core';
import {
  SpeechToSpeechStreamRequestFileFormat,
  speechToSpeechStreamRequestFileFormat,
} from './SpeechToSpeechStreamRequestFileFormat';
import {
  SpeechToSpeechStreamRequestVoiceChangerMode,
  speechToSpeechStreamRequestVoiceChangerMode,
} from './SpeechToSpeechStreamRequestVoiceChangerMode';
import {
  SpeechToSpeechStreamRequestTargetAccent,
  speechToSpeechStreamRequestTargetAccent,
} from './SpeechToSpeechStreamRequestTargetAccent';
import { BodySpeechToSpeechStreamingV1SpeechToSpeechVoiceIdStreamPost } from '../client/requests/BodySpeechToSpeechStreamingV1SpeechToSpeechVoiceIdStreamPost';

export type BodyVoiceChangerStreamingV1VoiceChangerVoiceIdStreamPost =
  BodySpeechToSpeechStreamingV1SpeechToSpeechVoiceIdStreamPost;
/**
 * zurg schema for the BodyVoiceChangerStreamingV1VoiceChangerVoiceIdStreamPost model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const bodyVoiceChangerStreamingV1VoiceChangerVoiceIdStreamPost = core.serialization.object({
  audio: core.serialization.unknown() as unknown as core.serialization.Schema<
    core.file.Uploadable,
    core.file.Uploadable
  >,
  modelId: core.serialization.property('model_id', core.serialization.string().optional()),
  voiceSettings: core.serialization.property(
    'voice_settings',
    core.serialization.string().optional(),
  ),
  seed: core.serialization.number().optional(),
  removeBackgroundNoise: core.serialization.property(
    'remove_background_noise',
    core.serialization.boolean().optional(),
  ),
  fileFormat: core.serialization.property(
    'file_format',
    core.serialization.lazy(() => speechToSpeechStreamRequestFileFormat).optional(),
  ),
  voiceChangerMode: core.serialization.property(
    'voice_changer_mode',
    core.serialization.lazy(() => speechToSpeechStreamRequestVoiceChangerMode).optional(),
  ),
  pitchShiftSemitones: core.serialization.property(
    'pitch_shift_semitones',
    core.serialization.number().optional(),
  ),
  accentStrength: core.serialization.property(
    'accent_strength',
    core.serialization.number().optional(),
  ),
  melodyStrength: core.serialization.property(
    'melody_strength',
    core.serialization.number().optional(),
  ),
  cadenceStrength: core.serialization.property(
    'cadence_strength',
    core.serialization.number().optional(),
  ),
  targetAccent: core.serialization.property(
    'target_accent',
    core.serialization.lazy(() => speechToSpeechStreamRequestTargetAccent).optional(),
  ),
});
export const bodyVoiceChangerStreamingV1VoiceChangerVoiceIdStreamPostResponse =
  bodyVoiceChangerStreamingV1VoiceChangerVoiceIdStreamPost;
export const bodyVoiceChangerStreamingV1VoiceChangerVoiceIdStreamPostRequest =
  bodyVoiceChangerStreamingV1VoiceChangerVoiceIdStreamPost;
