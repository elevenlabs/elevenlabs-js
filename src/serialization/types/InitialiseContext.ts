import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  initialiseContextRequest,
  initialiseContextResponse,
} from '../../api/types/InitialiseContext';
import type { InitialiseContextGenerationConfig } from './InitialiseContextGenerationConfig';
import type { InitialiseContextPronunciationDictionaryLocatorsItem } from './InitialiseContextPronunciationDictionaryLocatorsItem';
import type { InitialiseContextVoiceSettings } from './InitialiseContextVoiceSettings';

export const InitialiseContext: core.serialization.Schema<
  InitialiseContext.Raw,
  ElevenLabs.InitialiseContext
> = initialiseContextResponse;

export declare namespace InitialiseContext {
  export interface Raw {
    text: string;
    voice_settings?: InitialiseContextVoiceSettings.Raw | null;
    generation_config?: InitialiseContextGenerationConfig.Raw | null;
    pronunciation_dictionary_locators?:
      | InitialiseContextPronunciationDictionaryLocatorsItem.Raw[]
      | null;
    xi_api_key?: string | null;
    authorization?: string | null;
    context_id?: string | null;
  }
}
