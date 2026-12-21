import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { conversationInitiationClientDataConversationConfigOverrideTtsSupportedVoicesItem } from '../../api/types/ConversationInitiationClientDataConversationConfigOverrideTtsSupportedVoicesItem';
import type { ConversationInitiationClientDataConversationConfigOverrideTtsSupportedVoicesItem } from './ConversationInitiationClientDataConversationConfigOverrideTtsSupportedVoicesItem';

export const ConversationInitiationClientDataConversationConfigOverrideTtsSupportedVoices: core.serialization.Schema<
  ConversationInitiationClientDataConversationConfigOverrideTtsSupportedVoices.Raw,
  ElevenLabs.ConversationInitiationClientDataConversationConfigOverrideTtsSupportedVoices
> = core.serialization.list(
  core.serialization.lazy(
    () => conversationInitiationClientDataConversationConfigOverrideTtsSupportedVoicesItem,
  ),
);

export declare namespace ConversationInitiationClientDataConversationConfigOverrideTtsSupportedVoices {
  export type Raw =
    ConversationInitiationClientDataConversationConfigOverrideTtsSupportedVoicesItem.Raw[];
}
