import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  ttsConversationalConfigOverrideRequest,
  ttsConversationalConfigOverrideResponse,
} from '../../api/types/TtsConversationalConfigOverride';
import type { PydanticPronunciationDictionaryVersionLocator } from './PydanticPronunciationDictionaryVersionLocator';
import type { SupportedVoice } from './SupportedVoice';
import type { TtsConversationalModel } from './TtsConversationalModel';

export const TtsConversationalConfigOverride: core.serialization.Schema<
  TtsConversationalConfigOverride.Raw,
  ElevenLabs.TtsConversationalConfigOverride
> = ttsConversationalConfigOverrideResponse;

export declare namespace TtsConversationalConfigOverride {
  export interface Raw {
    model_id?: TtsConversationalModel.Raw | null;
    voice_id?: string | null;
    supported_voices?: SupportedVoice.Raw[] | null;
    stability?: number | null;
    speed?: number | null;
    similarity_boost?: number | null;
    clone_strength?: number | null;
    gain_db?: number | null;
    pronunciation_dictionary_locators?: PydanticPronunciationDictionaryVersionLocator.Raw[] | null;
  }
}
