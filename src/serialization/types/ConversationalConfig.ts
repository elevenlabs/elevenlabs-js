import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  conversationalConfigRequest,
  conversationalConfigResponse,
} from '../../api/types/ConversationalConfig';
import type { AgentConfig } from './AgentConfig';
import type { AsrConversationalConfig } from './AsrConversationalConfig';
import type { ConversationConfigOutput } from './ConversationConfigOutput';
import type { LanguagePresetOutput } from './LanguagePresetOutput';
import type { TtsConversationalConfigOutput } from './TtsConversationalConfigOutput';
import type { TurnConfig } from './TurnConfig';
import type { VadConfig } from './VadConfig';

export const ConversationalConfig: core.serialization.Schema<
  ConversationalConfig.Raw,
  ElevenLabs.ConversationalConfig
> = conversationalConfigResponse;

export declare namespace ConversationalConfig {
  export interface Raw {
    asr?: AsrConversationalConfig.Raw | null;
    turn?: TurnConfig.Raw | null;
    tts?: TtsConversationalConfigOutput.Raw | null;
    conversation?: ConversationConfigOutput.Raw | null;
    language_presets?: Record<string, LanguagePresetOutput.Raw> | null;
    vad?: VadConfig.Raw | null;
    agent?: AgentConfig.Raw | null;
  }
}
