import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  conversationInitiationClientDataConversationConfigOverrideAgentRequest,
  conversationInitiationClientDataConversationConfigOverrideAgentResponse,
} from '../../api/types/ConversationInitiationClientDataConversationConfigOverrideAgent';
import type { ConversationInitiationClientDataConversationConfigOverrideAgentPrompt } from './ConversationInitiationClientDataConversationConfigOverrideAgentPrompt';

export const ConversationInitiationClientDataConversationConfigOverrideAgent: core.serialization.Schema<
  ConversationInitiationClientDataConversationConfigOverrideAgent.Raw,
  ElevenLabs.ConversationInitiationClientDataConversationConfigOverrideAgent
> = conversationInitiationClientDataConversationConfigOverrideAgentResponse;

export declare namespace ConversationInitiationClientDataConversationConfigOverrideAgent {
  export interface Raw {
    first_message?: string | null;
    language?: string | null;
    max_conversation_duration_message?: string | null;
    prompt?: ConversationInitiationClientDataConversationConfigOverrideAgentPrompt.Raw | null;
  }
}
