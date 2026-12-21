import * as core from '../../../../core';
import { VoiceSettings, voiceSettings } from '../../../types/VoiceSettings';
import {
  PronunciationDictionaryVersionLocator,
  pronunciationDictionaryVersionLocator,
} from '../../../types/PronunciationDictionaryVersionLocator';
import {
  BodyTextToSpeechStreamWithTimestampsApplyTextNormalization,
  bodyTextToSpeechStreamWithTimestampsApplyTextNormalization,
} from './BodyTextToSpeechStreamWithTimestampsApplyTextNormalization';
import { EffectsSpecInput, effectsSpecInput } from '../../../types/EffectsSpecInput';
import { StreamTextToSpeechWithTimestampsRequest } from '../client/requests/StreamTextToSpeechWithTimestampsRequest';

export type BodyTextToSpeechStreamWithTimestamps = StreamTextToSpeechWithTimestampsRequest;
/**
 * zurg schema for the BodyTextToSpeechStreamWithTimestamps model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const bodyTextToSpeechStreamWithTimestamps = core.serialization.object({
  text: core.serialization.string(),
  modelId: core.serialization.property('model_id', core.serialization.string().optional()),
  languageCode: core.serialization.property(
    'language_code',
    core.serialization.string().optional(),
  ),
  voiceSettings: core.serialization.property(
    'voice_settings',
    core.serialization.lazy(() => voiceSettings).optional(),
  ),
  pronunciationDictionaryLocators: core.serialization.property(
    'pronunciation_dictionary_locators',
    core.serialization
      .list(core.serialization.lazy(() => pronunciationDictionaryVersionLocator))
      .optional(),
  ),
  seed: core.serialization.number().optional(),
  previousText: core.serialization.property(
    'previous_text',
    core.serialization.string().optional(),
  ),
  nextText: core.serialization.property('next_text', core.serialization.string().optional()),
  previousRequestIds: core.serialization.property(
    'previous_request_ids',
    core.serialization.list(core.serialization.string()).optional(),
  ),
  nextRequestIds: core.serialization.property(
    'next_request_ids',
    core.serialization.list(core.serialization.string()).optional(),
  ),
  usePvcAsIvc: core.serialization.property(
    'use_pvc_as_ivc',
    core.serialization.boolean().optional(),
  ),
  applyTextNormalization: core.serialization.property(
    'apply_text_normalization',
    core.serialization
      .lazy(() => bodyTextToSpeechStreamWithTimestampsApplyTextNormalization)
      .optional(),
  ),
  applyLanguageTextNormalization: core.serialization.property(
    'apply_language_text_normalization',
    core.serialization.boolean().optional(),
  ),
  audioEffects: core.serialization.property(
    'audio_effects',
    core.serialization.lazy(() => effectsSpecInput).optional(),
  ),
});
export const bodyTextToSpeechStreamWithTimestampsResponse = bodyTextToSpeechStreamWithTimestamps;
export const bodyTextToSpeechStreamWithTimestampsRequest = bodyTextToSpeechStreamWithTimestamps;
