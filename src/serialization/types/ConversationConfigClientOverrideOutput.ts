import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  conversationConfigClientOverrideOutputRequest,
  conversationConfigClientOverrideOutputResponse,
} from '../../api/types/ConversationConfigClientOverrideOutput';
import type { AgentConfigOverrideOutput } from './AgentConfigOverrideOutput';
import type { AsrConversationalConfigOverride } from './AsrConversationalConfigOverride';
import type { ConversationConfigOverride } from './ConversationConfigOverride';
import type { TtsConversationalConfigOverride } from './TtsConversationalConfigOverride';
import type { TurnConfigOverride } from './TurnConfigOverride';

export const ConversationConfigClientOverrideOutput: core.serialization.Schema<
  ConversationConfigClientOverrideOutput.Raw,
  ElevenLabs.ConversationConfigClientOverrideOutput
> = conversationConfigClientOverrideOutputResponse;

export declare namespace ConversationConfigClientOverrideOutput {
  export interface Raw {
    asr?: AsrConversationalConfigOverride.Raw | null;
    turn?: TurnConfigOverride.Raw | null;
    tts?: TtsConversationalConfigOverride.Raw | null;
    conversation?: ConversationConfigOverride.Raw | null;
    agent?: AgentConfigOverrideOutput.Raw | null;
  }
}
