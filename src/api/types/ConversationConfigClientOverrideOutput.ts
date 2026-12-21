import * as core from '../../core';
import {
  AsrConversationalConfigOverride,
  asrConversationalConfigOverride,
} from './AsrConversationalConfigOverride';
import { TurnConfigOverride, turnConfigOverride } from './TurnConfigOverride';
import {
  TtsConversationalConfigOverride,
  ttsConversationalConfigOverride,
} from './TtsConversationalConfigOverride';
import {
  ConversationConfigOverride,
  conversationConfigOverride,
} from './ConversationConfigOverride';
import { AgentConfigOverrideOutput, agentConfigOverrideOutput } from './AgentConfigOverrideOutput';

export interface ConversationConfigClientOverrideOutput {
  /** Configuration for conversational transcription */
  asr?: AsrConversationalConfigOverride;
  /** Configuration for turn detection */
  turn?: TurnConfigOverride;
  /** Configuration for conversational text to speech */
  tts?: TtsConversationalConfigOverride;
  /** Configuration for conversational events */
  conversation?: ConversationConfigOverride;
  /** Agent specific configuration */
  agent?: AgentConfigOverrideOutput;
}
/**
 * zurg schema for the ConversationConfigClientOverrideOutput model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const conversationConfigClientOverrideOutput: core.serialization.Schema<
  any,
  ConversationConfigClientOverrideOutput
> = core.serialization.object({
  asr: core.serialization.lazy(() => asrConversationalConfigOverride).optional(),
  turn: core.serialization.lazy(() => turnConfigOverride).optional(),
  tts: core.serialization.lazy(() => ttsConversationalConfigOverride).optional(),
  conversation: core.serialization.lazy(() => conversationConfigOverride).optional(),
  agent: core.serialization.lazy(() => agentConfigOverrideOutput).optional(),
});
export const conversationConfigClientOverrideOutputResponse =
  conversationConfigClientOverrideOutput;
export const conversationConfigClientOverrideOutputRequest = conversationConfigClientOverrideOutput;
