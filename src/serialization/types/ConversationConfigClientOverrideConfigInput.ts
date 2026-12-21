import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  conversationConfigClientOverrideConfigInputRequest,
  conversationConfigClientOverrideConfigInputResponse,
} from '../../api/types/ConversationConfigClientOverrideConfigInput';
import type { AgentConfigOverrideConfig } from './AgentConfigOverrideConfig';
import type { AsrConversationalConfigOverrideConfig } from './AsrConversationalConfigOverrideConfig';
import type { ConversationConfigOverrideConfig } from './ConversationConfigOverrideConfig';
import type { TtsConversationalConfigOverrideConfig } from './TtsConversationalConfigOverrideConfig';
import type { TurnConfigOverrideConfig } from './TurnConfigOverrideConfig';

export const ConversationConfigClientOverrideConfigInput: core.serialization.Schema<
  ConversationConfigClientOverrideConfigInput.Raw,
  ElevenLabs.ConversationConfigClientOverrideConfigInput
> = conversationConfigClientOverrideConfigInputResponse;

export declare namespace ConversationConfigClientOverrideConfigInput {
  export interface Raw {
    asr?: AsrConversationalConfigOverrideConfig.Raw | null;
    turn?: TurnConfigOverrideConfig.Raw | null;
    tts?: TtsConversationalConfigOverrideConfig.Raw | null;
    conversation?: ConversationConfigOverrideConfig.Raw | null;
    agent?: AgentConfigOverrideConfig.Raw | null;
  }
}
