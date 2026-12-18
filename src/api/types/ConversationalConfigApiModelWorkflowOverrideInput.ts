import * as core from '../../core';
import {
  AsrConversationalConfigWorkflowOverride,
  asrConversationalConfigWorkflowOverride,
} from './AsrConversationalConfigWorkflowOverride';
import {
  TurnConfigWorkflowOverride,
  turnConfigWorkflowOverride,
} from './TurnConfigWorkflowOverride';
import {
  TtsConversationalConfigWorkflowOverrideInput,
  ttsConversationalConfigWorkflowOverrideInput,
} from './TtsConversationalConfigWorkflowOverrideInput';
import {
  ConversationConfigWorkflowOverrideInput,
  conversationConfigWorkflowOverrideInput,
} from './ConversationConfigWorkflowOverrideInput';
import { VadConfigWorkflowOverride, vadConfigWorkflowOverride } from './VadConfigWorkflowOverride';
import {
  AgentConfigApiModelWorkflowOverrideInput,
  agentConfigApiModelWorkflowOverrideInput,
} from './AgentConfigApiModelWorkflowOverrideInput';
import { LanguagePresetInput, languagePresetInput } from './LanguagePresetInput';

export interface ConversationalConfigApiModelWorkflowOverrideInput {
  /** Configuration for conversational transcription */
  asr?: AsrConversationalConfigWorkflowOverride;
  /** Configuration for turn detection */
  turn?: TurnConfigWorkflowOverride;
  /** Configuration for conversational text to speech */
  tts?: TtsConversationalConfigWorkflowOverrideInput;
  /** Configuration for conversational events */
  conversation?: ConversationConfigWorkflowOverrideInput;
  /** Language presets for conversations */
  languagePresets?: Record<string, LanguagePresetInput>;
  /** Configuration for voice activity detection */
  vad?: VadConfigWorkflowOverride;
  /** Agent specific configuration */
  agent?: AgentConfigApiModelWorkflowOverrideInput;
}
/**
 * zurg schema for the ConversationalConfigApiModelWorkflowOverrideInput model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const conversationalConfigApiModelWorkflowOverrideInput: core.serialization.Schema<
  any,
  ConversationalConfigApiModelWorkflowOverrideInput
> = core.serialization.object({
  asr: core.serialization.lazy(() => asrConversationalConfigWorkflowOverride).optional(),
  turn: core.serialization.lazy(() => turnConfigWorkflowOverride).optional(),
  tts: core.serialization.lazy(() => ttsConversationalConfigWorkflowOverrideInput).optional(),
  conversation: core.serialization.lazy(() => conversationConfigWorkflowOverrideInput).optional(),
  languagePresets: core.serialization.property(
    'language_presets',
    core.serialization
      .record(
        core.serialization.string(),
        core.serialization.lazy(() => languagePresetInput),
      )
      .optional(),
  ),
  vad: core.serialization.lazy(() => vadConfigWorkflowOverride).optional(),
  agent: core.serialization.lazy(() => agentConfigApiModelWorkflowOverrideInput).optional(),
});
export const conversationalConfigApiModelWorkflowOverrideInputResponse =
  conversationalConfigApiModelWorkflowOverrideInput;
export const conversationalConfigApiModelWorkflowOverrideInputRequest =
  conversationalConfigApiModelWorkflowOverrideInput;
