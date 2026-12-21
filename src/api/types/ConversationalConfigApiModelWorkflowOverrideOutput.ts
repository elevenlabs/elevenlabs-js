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
  TtsConversationalConfigWorkflowOverrideOutput,
  ttsConversationalConfigWorkflowOverrideOutput,
} from './TtsConversationalConfigWorkflowOverrideOutput';
import {
  ConversationConfigWorkflowOverrideOutput,
  conversationConfigWorkflowOverrideOutput,
} from './ConversationConfigWorkflowOverrideOutput';
import { VadConfigWorkflowOverride, vadConfigWorkflowOverride } from './VadConfigWorkflowOverride';
import {
  AgentConfigApiModelWorkflowOverrideOutput,
  agentConfigApiModelWorkflowOverrideOutput,
} from './AgentConfigApiModelWorkflowOverrideOutput';
import { LanguagePresetOutput, languagePresetOutput } from './LanguagePresetOutput';

export interface ConversationalConfigApiModelWorkflowOverrideOutput {
  /** Configuration for conversational transcription */
  asr?: AsrConversationalConfigWorkflowOverride;
  /** Configuration for turn detection */
  turn?: TurnConfigWorkflowOverride;
  /** Configuration for conversational text to speech */
  tts?: TtsConversationalConfigWorkflowOverrideOutput;
  /** Configuration for conversational events */
  conversation?: ConversationConfigWorkflowOverrideOutput;
  /** Language presets for conversations */
  languagePresets?: Record<string, LanguagePresetOutput>;
  /** Configuration for voice activity detection */
  vad?: VadConfigWorkflowOverride;
  /** Agent specific configuration */
  agent?: AgentConfigApiModelWorkflowOverrideOutput;
}
/**
 * zurg schema for the ConversationalConfigApiModelWorkflowOverrideOutput model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const conversationalConfigApiModelWorkflowOverrideOutput: core.serialization.Schema<
  any,
  ConversationalConfigApiModelWorkflowOverrideOutput
> = core.serialization.object({
  asr: core.serialization.lazy(() => asrConversationalConfigWorkflowOverride).optional(),
  turn: core.serialization.lazy(() => turnConfigWorkflowOverride).optional(),
  tts: core.serialization.lazy(() => ttsConversationalConfigWorkflowOverrideOutput).optional(),
  conversation: core.serialization.lazy(() => conversationConfigWorkflowOverrideOutput).optional(),
  languagePresets: core.serialization.property(
    'language_presets',
    core.serialization
      .record(
        core.serialization.string(),
        core.serialization.lazy(() => languagePresetOutput),
      )
      .optional(),
  ),
  vad: core.serialization.lazy(() => vadConfigWorkflowOverride).optional(),
  agent: core.serialization.lazy(() => agentConfigApiModelWorkflowOverrideOutput).optional(),
});
export const conversationalConfigApiModelWorkflowOverrideOutputResponse =
  conversationalConfigApiModelWorkflowOverrideOutput;
export const conversationalConfigApiModelWorkflowOverrideOutputRequest =
  conversationalConfigApiModelWorkflowOverrideOutput;
