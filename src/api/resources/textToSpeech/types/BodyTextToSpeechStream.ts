import * as core from '../../../../core';
import { VoiceSettings, voiceSettings } from '../../../types/VoiceSettings';
import {
  PronunciationDictionaryVersionLocator,
  pronunciationDictionaryVersionLocator,
} from '../../../types/PronunciationDictionaryVersionLocator';
import {
  BodyTextToSpeechStreamApplyTextNormalization,
  bodyTextToSpeechStreamApplyTextNormalization,
} from './BodyTextToSpeechStreamApplyTextNormalization';
import { EffectsSpecInput, effectsSpecInput } from '../../../types/EffectsSpecInput';
import { StreamTextToSpeechRequest } from '../client/requests/StreamTextToSpeechRequest';

export type BodyTextToSpeechStream = StreamTextToSpeechRequest;
/**
 * zurg schema for the BodyTextToSpeechStream model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const bodyTextToSpeechStream = core.serialization.object({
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
    core.serialization.lazy(() => bodyTextToSpeechStreamApplyTextNormalization).optional(),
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
export const bodyTextToSpeechStreamResponse = bodyTextToSpeechStream;
export const bodyTextToSpeechStreamRequest = bodyTextToSpeechStream;
