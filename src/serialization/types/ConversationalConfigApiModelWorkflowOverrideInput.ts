import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  conversationalConfigApiModelWorkflowOverrideInputRequest,
  conversationalConfigApiModelWorkflowOverrideInputResponse,
} from '../../api/types/ConversationalConfigApiModelWorkflowOverrideInput';
import type { AgentConfigApiModelWorkflowOverrideInput } from './AgentConfigApiModelWorkflowOverrideInput';
import type { AsrConversationalConfigWorkflowOverride } from './AsrConversationalConfigWorkflowOverride';
import type { ConversationConfigWorkflowOverrideInput } from './ConversationConfigWorkflowOverrideInput';
import type { LanguagePresetInput } from './LanguagePresetInput';
import type { TtsConversationalConfigWorkflowOverrideInput } from './TtsConversationalConfigWorkflowOverrideInput';
import type { TurnConfigWorkflowOverride } from './TurnConfigWorkflowOverride';
import type { VadConfigWorkflowOverride } from './VadConfigWorkflowOverride';

export const ConversationalConfigApiModelWorkflowOverrideInput: core.serialization.Schema<
  ConversationalConfigApiModelWorkflowOverrideInput.Raw,
  ElevenLabs.ConversationalConfigApiModelWorkflowOverrideInput
> = conversationalConfigApiModelWorkflowOverrideInputResponse;

export declare namespace ConversationalConfigApiModelWorkflowOverrideInput {
  export interface Raw {
    asr?: AsrConversationalConfigWorkflowOverride.Raw | null;
    turn?: TurnConfigWorkflowOverride.Raw | null;
    tts?: TtsConversationalConfigWorkflowOverrideInput.Raw | null;
    conversation?: ConversationConfigWorkflowOverrideInput.Raw | null;
    language_presets?: Record<string, LanguagePresetInput.Raw> | null;
    vad?: VadConfigWorkflowOverride.Raw | null;
    agent?: AgentConfigApiModelWorkflowOverrideInput.Raw | null;
  }
}
