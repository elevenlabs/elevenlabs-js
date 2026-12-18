import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  conversationInitiationClientDataConversationConfigOverrideAsrRequest,
  conversationInitiationClientDataConversationConfigOverrideAsrResponse,
} from '../../api/types/ConversationInitiationClientDataConversationConfigOverrideAsr';

export const ConversationInitiationClientDataConversationConfigOverrideAsr: core.serialization.Schema<
  ConversationInitiationClientDataConversationConfigOverrideAsr.Raw,
  ElevenLabs.ConversationInitiationClientDataConversationConfigOverrideAsr
> = conversationInitiationClientDataConversationConfigOverrideAsrResponse;

export declare namespace ConversationInitiationClientDataConversationConfigOverrideAsr {
  export interface Raw {
    keywords?: string[] | null;
  }
}
