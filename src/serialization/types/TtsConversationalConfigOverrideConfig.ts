import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  ttsConversationalConfigOverrideConfigRequest,
  ttsConversationalConfigOverrideConfigResponse,
} from '../../api/types/TtsConversationalConfigOverrideConfig';

export const TtsConversationalConfigOverrideConfig: core.serialization.Schema<
  TtsConversationalConfigOverrideConfig.Raw,
  ElevenLabs.TtsConversationalConfigOverrideConfig
> = ttsConversationalConfigOverrideConfigResponse;

export declare namespace TtsConversationalConfigOverrideConfig {
  export interface Raw {
    model_id?: boolean | null;
    voice_id?: boolean | null;
    supported_voices?: boolean | null;
    stability?: boolean | null;
    speed?: boolean | null;
    similarity_boost?: boolean | null;
    clone_strength?: boolean | null;
    gain_db?: boolean | null;
    pronunciation_dictionary_locators?: boolean | null;
  }
}
