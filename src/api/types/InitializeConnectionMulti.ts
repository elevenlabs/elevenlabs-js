import * as core from '../../core';
import {
  InitializeConnectionMultiText,
  initializeConnectionMultiText,
} from './InitializeConnectionMultiText';
import {
  InitializeConnectionMultiVoiceSettings,
  initializeConnectionMultiVoiceSettings,
} from './InitializeConnectionMultiVoiceSettings';
import {
  InitializeConnectionMultiGenerationConfig,
  initializeConnectionMultiGenerationConfig,
} from './InitializeConnectionMultiGenerationConfig';
import {
  InitializeConnectionMultiPronunciationDictionaryLocatorsItem,
  initializeConnectionMultiPronunciationDictionaryLocatorsItem,
} from './InitializeConnectionMultiPronunciationDictionaryLocatorsItem';

export interface InitializeConnectionMulti {
  /** The initial text that must be sent is a blank space. */
  text: InitializeConnectionMultiText;
  voiceSettings?: InitializeConnectionMultiVoiceSettings;
  generationConfig?: InitializeConnectionMultiGenerationConfig;
  pronunciationDictionaryLocators?: InitializeConnectionMultiPronunciationDictionaryLocatorsItem[];
  xiApiKey?: string;
  authorization?: string;
  contextId?: string;
}
/**
 * zurg schema for the InitializeConnectionMulti model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const initializeConnectionMulti: core.serialization.Schema<any, InitializeConnectionMulti> =
  core.serialization.object({
    text: core.serialization.lazy(() => initializeConnectionMultiText),
    voiceSettings: core.serialization.property(
      'voice_settings',
      core.serialization.lazy(() => initializeConnectionMultiVoiceSettings).optional(),
    ),
    generationConfig: core.serialization.property(
      'generation_config',
      core.serialization.lazy(() => initializeConnectionMultiGenerationConfig).optional(),
    ),
    pronunciationDictionaryLocators: core.serialization.property(
      'pronunciation_dictionary_locators',
      core.serialization
        .list(
          core.serialization.lazy(
            () => initializeConnectionMultiPronunciationDictionaryLocatorsItem,
          ),
        )
        .optional(),
    ),
    xiApiKey: core.serialization.property('xi_api_key', core.serialization.string().optional()),
    authorization: core.serialization.string().optional(),
    contextId: core.serialization.property('context_id', core.serialization.string().optional()),
  });
export const initializeConnectionMultiResponse = initializeConnectionMulti;
export const initializeConnectionMultiRequest = initializeConnectionMulti;
