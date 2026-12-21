import * as core from '../../core';
import {
  AsrConversationalConfigOverrideConfig,
  asrConversationalConfigOverrideConfig,
} from './AsrConversationalConfigOverrideConfig';
import { TurnConfigOverrideConfig, turnConfigOverrideConfig } from './TurnConfigOverrideConfig';
import {
  TtsConversationalConfigOverrideConfig,
  ttsConversationalConfigOverrideConfig,
} from './TtsConversationalConfigOverrideConfig';
import {
  ConversationConfigOverrideConfig,
  conversationConfigOverrideConfig,
} from './ConversationConfigOverrideConfig';
import { AgentConfigOverrideConfig, agentConfigOverrideConfig } from './AgentConfigOverrideConfig';

export interface ConversationConfigClientOverrideConfigOutput {
  asr?: AsrConversationalConfigOverrideConfig;
  turn?: TurnConfigOverrideConfig;
  tts?: TtsConversationalConfigOverrideConfig;
  conversation?: ConversationConfigOverrideConfig;
  agent?: AgentConfigOverrideConfig;
}
/**
 * zurg schema for the ConversationConfigClientOverrideConfigOutput model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const conversationConfigClientOverrideConfigOutput: core.serialization.Schema<
  any,
  ConversationConfigClientOverrideConfigOutput
> = core.serialization.object({
  asr: core.serialization.lazy(() => asrConversationalConfigOverrideConfig).optional(),
  turn: core.serialization.lazy(() => turnConfigOverrideConfig).optional(),
  tts: core.serialization.lazy(() => ttsConversationalConfigOverrideConfig).optional(),
  conversation: core.serialization.lazy(() => conversationConfigOverrideConfig).optional(),
  agent: core.serialization.lazy(() => agentConfigOverrideConfig).optional(),
});
export const conversationConfigClientOverrideConfigOutputResponse =
  conversationConfigClientOverrideConfigOutput;
export const conversationConfigClientOverrideConfigOutputRequest =
  conversationConfigClientOverrideConfigOutput;
