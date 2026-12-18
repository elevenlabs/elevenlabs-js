import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  conversationalConfigApiModelWorkflowOverrideOutputRequest,
  conversationalConfigApiModelWorkflowOverrideOutputResponse,
} from '../../api/types/ConversationalConfigApiModelWorkflowOverrideOutput';
import type { AgentConfigApiModelWorkflowOverrideOutput } from './AgentConfigApiModelWorkflowOverrideOutput';
import type { AsrConversationalConfigWorkflowOverride } from './AsrConversationalConfigWorkflowOverride';
import type { ConversationConfigWorkflowOverrideOutput } from './ConversationConfigWorkflowOverrideOutput';
import type { LanguagePresetOutput } from './LanguagePresetOutput';
import type { TtsConversationalConfigWorkflowOverrideOutput } from './TtsConversationalConfigWorkflowOverrideOutput';
import type { TurnConfigWorkflowOverride } from './TurnConfigWorkflowOverride';
import type { VadConfigWorkflowOverride } from './VadConfigWorkflowOverride';

export const ConversationalConfigApiModelWorkflowOverrideOutput: core.serialization.Schema<
  ConversationalConfigApiModelWorkflowOverrideOutput.Raw,
  ElevenLabs.ConversationalConfigApiModelWorkflowOverrideOutput
> = conversationalConfigApiModelWorkflowOverrideOutputResponse;

export declare namespace ConversationalConfigApiModelWorkflowOverrideOutput {
  export interface Raw {
    asr?: AsrConversationalConfigWorkflowOverride.Raw | null;
    turn?: TurnConfigWorkflowOverride.Raw | null;
    tts?: TtsConversationalConfigWorkflowOverrideOutput.Raw | null;
    conversation?: ConversationConfigWorkflowOverrideOutput.Raw | null;
    language_presets?: Record<string, LanguagePresetOutput.Raw> | null;
    vad?: VadConfigWorkflowOverride.Raw | null;
    agent?: AgentConfigApiModelWorkflowOverrideOutput.Raw | null;
  }
}
