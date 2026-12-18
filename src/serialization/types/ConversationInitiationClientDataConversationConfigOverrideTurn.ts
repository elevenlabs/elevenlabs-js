import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  conversationInitiationClientDataConversationConfigOverrideTurnRequest,
  conversationInitiationClientDataConversationConfigOverrideTurnResponse,
} from '../../api/types/ConversationInitiationClientDataConversationConfigOverrideTurn';
import type { ConversationInitiationClientDataConversationConfigOverrideTurnSoftTimeoutConfig } from './ConversationInitiationClientDataConversationConfigOverrideTurnSoftTimeoutConfig';

export const ConversationInitiationClientDataConversationConfigOverrideTurn: core.serialization.Schema<
  ConversationInitiationClientDataConversationConfigOverrideTurn.Raw,
  ElevenLabs.ConversationInitiationClientDataConversationConfigOverrideTurn
> = conversationInitiationClientDataConversationConfigOverrideTurnResponse;

export declare namespace ConversationInitiationClientDataConversationConfigOverrideTurn {
  export interface Raw {
    soft_timeout_config?: ConversationInitiationClientDataConversationConfigOverrideTurnSoftTimeoutConfig.Raw | null;
    noisy_environment_message?: string | null;
  }
}
