import * as core from '../../core';

export interface TtsConversationalConfigOverrideConfig {
  /** Whether to allow overriding the model_id field. */
  modelId?: boolean;
  /** Whether to allow overriding the voice_id field. */
  voiceId?: boolean;
  /** Whether to allow overriding the supported_voices field. */
  supportedVoices?: boolean;
  /** Whether to allow overriding the stability field. */
  stability?: boolean;
  /** Whether to allow overriding the speed field. */
  speed?: boolean;
  /** Whether to allow overriding the similarity_boost field. */
  similarityBoost?: boolean;
  /** Whether to allow overriding the clone_strength field. */
  cloneStrength?: boolean;
  /** Whether to allow overriding the gain_db field. */
  gainDb?: boolean;
  /** Whether to allow overriding the pronunciation_dictionary_locators field. */
  pronunciationDictionaryLocators?: boolean;
}
/**
 * zurg schema for the TtsConversationalConfigOverrideConfig model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const ttsConversationalConfigOverrideConfig: core.serialization.Schema<
  any,
  TtsConversationalConfigOverrideConfig
> = core.serialization.object({
  modelId: core.serialization.property('model_id', core.serialization.boolean().optional()),
  voiceId: core.serialization.property('voice_id', core.serialization.boolean().optional()),
  supportedVoices: core.serialization.property(
    'supported_voices',
    core.serialization.boolean().optional(),
  ),
  stability: core.serialization.boolean().optional(),
  speed: core.serialization.boolean().optional(),
  similarityBoost: core.serialization.property(
    'similarity_boost',
    core.serialization.boolean().optional(),
  ),
  cloneStrength: core.serialization.property(
    'clone_strength',
    core.serialization.boolean().optional(),
  ),
  gainDb: core.serialization.property('gain_db', core.serialization.boolean().optional()),
  pronunciationDictionaryLocators: core.serialization.property(
    'pronunciation_dictionary_locators',
    core.serialization.boolean().optional(),
  ),
});
export const ttsConversationalConfigOverrideConfigResponse = ttsConversationalConfigOverrideConfig;
export const ttsConversationalConfigOverrideConfigRequest = ttsConversationalConfigOverrideConfig;
