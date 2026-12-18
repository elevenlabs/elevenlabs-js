import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  conversationConfigClientOverrideConfigOutputRequest,
  conversationConfigClientOverrideConfigOutputResponse,
} from '../../api/types/ConversationConfigClientOverrideConfigOutput';
import type { AgentConfigOverrideConfig } from './AgentConfigOverrideConfig';
import type { AsrConversationalConfigOverrideConfig } from './AsrConversationalConfigOverrideConfig';
import type { ConversationConfigOverrideConfig } from './ConversationConfigOverrideConfig';
import type { TtsConversationalConfigOverrideConfig } from './TtsConversationalConfigOverrideConfig';
import type { TurnConfigOverrideConfig } from './TurnConfigOverrideConfig';

export const ConversationConfigClientOverrideConfigOutput: core.serialization.Schema<
  ConversationConfigClientOverrideConfigOutput.Raw,
  ElevenLabs.ConversationConfigClientOverrideConfigOutput
> = conversationConfigClientOverrideConfigOutputResponse;

export declare namespace ConversationConfigClientOverrideConfigOutput {
  export interface Raw {
    asr?: AsrConversationalConfigOverrideConfig.Raw | null;
    turn?: TurnConfigOverrideConfig.Raw | null;
    tts?: TtsConversationalConfigOverrideConfig.Raw | null;
    conversation?: ConversationConfigOverrideConfig.Raw | null;
    agent?: AgentConfigOverrideConfig.Raw | null;
  }
}
