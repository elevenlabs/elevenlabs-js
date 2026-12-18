import * as core from '../../../../core';
import {
  SpeechToSpeechRequestFileFormat,
  speechToSpeechRequestFileFormat,
} from './SpeechToSpeechRequestFileFormat';
import {
  SpeechToSpeechRequestVoiceChangerMode,
  speechToSpeechRequestVoiceChangerMode,
} from './SpeechToSpeechRequestVoiceChangerMode';
import {
  SpeechToSpeechRequestTargetAccent,
  speechToSpeechRequestTargetAccent,
} from './SpeechToSpeechRequestTargetAccent';
import { BodySpeechToSpeechV1SpeechToSpeechVoiceIdPost } from '../client/requests/BodySpeechToSpeechV1SpeechToSpeechVoiceIdPost';

export type BodyVoiceChangerV1VoiceChangerVoiceIdPost =
  BodySpeechToSpeechV1SpeechToSpeechVoiceIdPost;
/**
 * zurg schema for the BodyVoiceChangerV1VoiceChangerVoiceIdPost model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const bodyVoiceChangerV1VoiceChangerVoiceIdPost = core.serialization.object({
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
    core.serialization.lazy(() => speechToSpeechRequestFileFormat).optional(),
  ),
  voiceChangerMode: core.serialization.property(
    'voice_changer_mode',
    core.serialization.lazy(() => speechToSpeechRequestVoiceChangerMode).optional(),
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
    core.serialization.lazy(() => speechToSpeechRequestTargetAccent).optional(),
  ),
});
export const bodyVoiceChangerV1VoiceChangerVoiceIdPostResponse =
  bodyVoiceChangerV1VoiceChangerVoiceIdPost;
export const bodyVoiceChangerV1VoiceChangerVoiceIdPostRequest =
  bodyVoiceChangerV1VoiceChangerVoiceIdPost;
