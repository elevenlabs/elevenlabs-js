import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  conversationConfigClientOverrideInputRequest,
  conversationConfigClientOverrideInputResponse,
} from '../../api/types/ConversationConfigClientOverrideInput';
import type { AgentConfigOverrideInput } from './AgentConfigOverrideInput';
import type { AsrConversationalConfigOverride } from './AsrConversationalConfigOverride';
import type { ConversationConfigOverride } from './ConversationConfigOverride';
import type { TtsConversationalConfigOverride } from './TtsConversationalConfigOverride';
import type { TurnConfigOverride } from './TurnConfigOverride';

export const ConversationConfigClientOverrideInput: core.serialization.Schema<
  ConversationConfigClientOverrideInput.Raw,
  ElevenLabs.ConversationConfigClientOverrideInput
> = conversationConfigClientOverrideInputResponse;

export declare namespace ConversationConfigClientOverrideInput {
  export interface Raw {
    asr?: AsrConversationalConfigOverride.Raw | null;
    turn?: TurnConfigOverride.Raw | null;
    tts?: TtsConversationalConfigOverride.Raw | null;
    conversation?: ConversationConfigOverride.Raw | null;
    agent?: AgentConfigOverrideInput.Raw | null;
  }
}
