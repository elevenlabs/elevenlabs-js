import * as core from '../../core';
import { TtsConversationalModel, ttsConversationalModel } from './TtsConversationalModel';
import { SupportedVoice, supportedVoice } from './SupportedVoice';
import {
  PydanticPronunciationDictionaryVersionLocator,
  pydanticPronunciationDictionaryVersionLocator,
} from './PydanticPronunciationDictionaryVersionLocator';

export interface TtsConversationalConfigOverride {
  /** The model to use for TTS */
  modelId?: TtsConversationalModel;
  /** The voice ID to use for TTS */
  voiceId?: string;
  /** Additional supported voices for the agent */
  supportedVoices?: SupportedVoice[];
  /** The stability of generated speech */
  stability?: number;
  /** The speed of generated speech */
  speed?: number;
  /** The similarity boost for generated speech */
  similarityBoost?: number;
  /** The clone strength for generated speech */
  cloneStrength?: number;
  /** The gain in dB for generated speech */
  gainDb?: number;
  /** The pronunciation dictionary locators */
  pronunciationDictionaryLocators?: PydanticPronunciationDictionaryVersionLocator[];
}
/**
 * zurg schema for the TtsConversationalConfigOverride model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const ttsConversationalConfigOverride: core.serialization.Schema<
  any,
  TtsConversationalConfigOverride
> = core.serialization.object({
  modelId: core.serialization.property(
    'model_id',
    core.serialization.lazy(() => ttsConversationalModel).optional(),
  ),
  voiceId: core.serialization.property('voice_id', core.serialization.string().optional()),
  supportedVoices: core.serialization.property(
    'supported_voices',
    core.serialization.list(core.serialization.lazy(() => supportedVoice)).optional(),
  ),
  stability: core.serialization.number().optional(),
  speed: core.serialization.number().optional(),
  similarityBoost: core.serialization.property(
    'similarity_boost',
    core.serialization.number().optional(),
  ),
  cloneStrength: core.serialization.property(
    'clone_strength',
    core.serialization.number().optional(),
  ),
  gainDb: core.serialization.property('gain_db', core.serialization.number().optional()),
  pronunciationDictionaryLocators: core.serialization.property(
    'pronunciation_dictionary_locators',
    core.serialization
      .list(core.serialization.lazy(() => pydanticPronunciationDictionaryVersionLocator))
      .optional(),
  ),
});
export const ttsConversationalConfigOverrideResponse = ttsConversationalConfigOverride;
export const ttsConversationalConfigOverrideRequest = ttsConversationalConfigOverride;
