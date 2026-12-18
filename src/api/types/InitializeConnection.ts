import * as core from '../../core';
import { InitializeConnectionText, initializeConnectionText } from './InitializeConnectionText';
import {
  InitializeConnectionVoiceSettings,
  initializeConnectionVoiceSettings,
} from './InitializeConnectionVoiceSettings';
import {
  InitializeConnectionGenerationConfig,
  initializeConnectionGenerationConfig,
} from './InitializeConnectionGenerationConfig';
import {
  InitializeConnectionPronunciationDictionaryLocatorsItem,
  initializeConnectionPronunciationDictionaryLocatorsItem,
} from './InitializeConnectionPronunciationDictionaryLocatorsItem';

export interface InitializeConnection {
  /** The initial text that must be sent is a blank space. */
  text: InitializeConnectionText;
  voiceSettings?: InitializeConnectionVoiceSettings;
  generationConfig?: InitializeConnectionGenerationConfig;
  pronunciationDictionaryLocators?: InitializeConnectionPronunciationDictionaryLocatorsItem[];
  xiApiKey?: string;
  authorization?: string;
}
/**
 * zurg schema for the InitializeConnection model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const initializeConnection: core.serialization.Schema<any, InitializeConnection> =
  core.serialization.object({
    text: core.serialization.lazy(() => initializeConnectionText),
    voiceSettings: core.serialization.property(
      'voice_settings',
      core.serialization.lazy(() => initializeConnectionVoiceSettings).optional(),
    ),
    generationConfig: core.serialization.property(
      'generation_config',
      core.serialization.lazy(() => initializeConnectionGenerationConfig).optional(),
    ),
    pronunciationDictionaryLocators: core.serialization.property(
      'pronunciation_dictionary_locators',
      core.serialization
        .list(
          core.serialization.lazy(() => initializeConnectionPronunciationDictionaryLocatorsItem),
        )
        .optional(),
    ),
    xiApiKey: core.serialization.property('xi_api_key', core.serialization.string().optional()),
    authorization: core.serialization.string().optional(),
  });
export const initializeConnectionResponse = initializeConnection;
export const initializeConnectionRequest = initializeConnection;
