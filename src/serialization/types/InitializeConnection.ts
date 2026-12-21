import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  initializeConnectionRequest,
  initializeConnectionResponse,
} from '../../api/types/InitializeConnection';
import type { InitializeConnectionGenerationConfig } from './InitializeConnectionGenerationConfig';
import type { InitializeConnectionPronunciationDictionaryLocatorsItem } from './InitializeConnectionPronunciationDictionaryLocatorsItem';
import type { InitializeConnectionText } from './InitializeConnectionText';
import type { InitializeConnectionVoiceSettings } from './InitializeConnectionVoiceSettings';

export const InitializeConnection: core.serialization.Schema<
  InitializeConnection.Raw,
  ElevenLabs.InitializeConnection
> = initializeConnectionResponse;

export declare namespace InitializeConnection {
  export interface Raw {
    text: InitializeConnectionText.Raw;
    voice_settings?: InitializeConnectionVoiceSettings.Raw | null;
    generation_config?: InitializeConnectionGenerationConfig.Raw | null;
    pronunciation_dictionary_locators?:
      | InitializeConnectionPronunciationDictionaryLocatorsItem.Raw[]
      | null;
    xi_api_key?: string | null;
    authorization?: string | null;
  }
}
