import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  speechEngineConversationInitiationClientDataConfigRequest,
  speechEngineConversationInitiationClientDataConfigResponse,
} from '../../api/types/SpeechEngineConversationInitiationClientDataConfig';

export const SpeechEngineConversationInitiationClientDataConfig: core.serialization.Schema<
  SpeechEngineConversationInitiationClientDataConfig.Raw,
  ElevenLabs.SpeechEngineConversationInitiationClientDataConfig
> = speechEngineConversationInitiationClientDataConfigResponse;

export declare namespace SpeechEngineConversationInitiationClientDataConfig {
  export interface Raw {
    first_message?: boolean | null;
  }
}
