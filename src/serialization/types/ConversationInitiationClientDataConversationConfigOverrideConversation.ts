import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  conversationInitiationClientDataConversationConfigOverrideConversationRequest,
  conversationInitiationClientDataConversationConfigOverrideConversationResponse,
} from '../../api/types/ConversationInitiationClientDataConversationConfigOverrideConversation';

export const ConversationInitiationClientDataConversationConfigOverrideConversation: core.serialization.Schema<
  ConversationInitiationClientDataConversationConfigOverrideConversation.Raw,
  ElevenLabs.ConversationInitiationClientDataConversationConfigOverrideConversation
> = conversationInitiationClientDataConversationConfigOverrideConversationResponse;

export declare namespace ConversationInitiationClientDataConversationConfigOverrideConversation {
  export interface Raw {
    text_only?: boolean | null;
    max_duration_seconds?: number | null;
  }
}
