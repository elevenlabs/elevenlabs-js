import * as core from '../../core';
import {
  InitialiseContextVoiceSettings,
  initialiseContextVoiceSettings,
} from './InitialiseContextVoiceSettings';
import {
  InitialiseContextGenerationConfig,
  initialiseContextGenerationConfig,
} from './InitialiseContextGenerationConfig';
import {
  InitialiseContextPronunciationDictionaryLocatorsItem,
  initialiseContextPronunciationDictionaryLocatorsItem,
} from './InitialiseContextPronunciationDictionaryLocatorsItem';

export interface InitialiseContext {
  text: string;
  voiceSettings?: InitialiseContextVoiceSettings;
  generationConfig?: InitialiseContextGenerationConfig;
  pronunciationDictionaryLocators?: InitialiseContextPronunciationDictionaryLocatorsItem[];
  xiApiKey?: string;
  authorization?: string;
  contextId?: string;
}
/**
 * zurg schema for the InitialiseContext model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const initialiseContext: core.serialization.Schema<any, InitialiseContext> =
  core.serialization.object({
    text: core.serialization.string(),
    voiceSettings: core.serialization.property(
      'voice_settings',
      core.serialization.lazy(() => initialiseContextVoiceSettings).optional(),
    ),
    generationConfig: core.serialization.property(
      'generation_config',
      core.serialization.lazy(() => initialiseContextGenerationConfig).optional(),
    ),
    pronunciationDictionaryLocators: core.serialization.property(
      'pronunciation_dictionary_locators',
      core.serialization
        .list(core.serialization.lazy(() => initialiseContextPronunciationDictionaryLocatorsItem))
        .optional(),
    ),
    xiApiKey: core.serialization.property('xi_api_key', core.serialization.string().optional()),
    authorization: core.serialization.string().optional(),
    contextId: core.serialization.property('context_id', core.serialization.string().optional()),
  });
export const initialiseContextResponse = initialiseContext;
export const initialiseContextRequest = initialiseContext;
