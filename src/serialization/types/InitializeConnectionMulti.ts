import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  initializeConnectionMultiRequest,
  initializeConnectionMultiResponse,
} from '../../api/types/InitializeConnectionMulti';
import type { InitializeConnectionMultiGenerationConfig } from './InitializeConnectionMultiGenerationConfig';
import type { InitializeConnectionMultiPronunciationDictionaryLocatorsItem } from './InitializeConnectionMultiPronunciationDictionaryLocatorsItem';
import type { InitializeConnectionMultiText } from './InitializeConnectionMultiText';
import type { InitializeConnectionMultiVoiceSettings } from './InitializeConnectionMultiVoiceSettings';

export const InitializeConnectionMulti: core.serialization.Schema<
  InitializeConnectionMulti.Raw,
  ElevenLabs.InitializeConnectionMulti
> = initializeConnectionMultiResponse;

export declare namespace InitializeConnectionMulti {
  export interface Raw {
    text: InitializeConnectionMultiText.Raw;
    voice_settings?: InitializeConnectionMultiVoiceSettings.Raw | null;
    generation_config?: InitializeConnectionMultiGenerationConfig.Raw | null;
    pronunciation_dictionary_locators?:
      | InitializeConnectionMultiPronunciationDictionaryLocatorsItem.Raw[]
      | null;
    xi_api_key?: string | null;
    authorization?: string | null;
    context_id?: string | null;
  }
}
