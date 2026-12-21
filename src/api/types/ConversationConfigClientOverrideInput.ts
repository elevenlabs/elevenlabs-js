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
import { AgentConfigOverrideInput, agentConfigOverrideInput } from './AgentConfigOverrideInput';

export interface ConversationConfigClientOverrideInput {
  /** Configuration for conversational transcription */
  asr?: AsrConversationalConfigOverride;
  /** Configuration for turn detection */
  turn?: TurnConfigOverride;
  /** Configuration for conversational text to speech */
  tts?: TtsConversationalConfigOverride;
  /** Configuration for conversational events */
  conversation?: ConversationConfigOverride;
  /** Agent specific configuration */
  agent?: AgentConfigOverrideInput;
}
/**
 * zurg schema for the ConversationConfigClientOverrideInput model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const conversationConfigClientOverrideInput: core.serialization.Schema<
  any,
  ConversationConfigClientOverrideInput
> = core.serialization.object({
  asr: core.serialization.lazy(() => asrConversationalConfigOverride).optional(),
  turn: core.serialization.lazy(() => turnConfigOverride).optional(),
  tts: core.serialization.lazy(() => ttsConversationalConfigOverride).optional(),
  conversation: core.serialization.lazy(() => conversationConfigOverride).optional(),
  agent: core.serialization.lazy(() => agentConfigOverrideInput).optional(),
});
export const conversationConfigClientOverrideInputResponse = conversationConfigClientOverrideInput;
export const conversationConfigClientOverrideInputRequest = conversationConfigClientOverrideInput;
