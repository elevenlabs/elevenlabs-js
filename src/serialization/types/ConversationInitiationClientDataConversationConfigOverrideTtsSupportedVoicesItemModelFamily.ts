import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { conversationInitiationClientDataConversationConfigOverrideTtsSupportedVoicesItemModelFamily } from '../../api/types/ConversationInitiationClientDataConversationConfigOverrideTtsSupportedVoicesItemModelFamily';

export const ConversationInitiationClientDataConversationConfigOverrideTtsSupportedVoicesItemModelFamily: core.serialization.Schema<
  ConversationInitiationClientDataConversationConfigOverrideTtsSupportedVoicesItemModelFamily.Raw,
  ElevenLabs.ConversationInitiationClientDataConversationConfigOverrideTtsSupportedVoicesItemModelFamily
> = conversationInitiationClientDataConversationConfigOverrideTtsSupportedVoicesItemModelFamily;

export declare namespace ConversationInitiationClientDataConversationConfigOverrideTtsSupportedVoicesItemModelFamily {
  export type Raw = 'turbo' | 'flash' | 'multilingual' | 'v3_conversational' | 'v4' | 'v4_turbo';
}
