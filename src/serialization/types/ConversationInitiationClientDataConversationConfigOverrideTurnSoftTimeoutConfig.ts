import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  conversationInitiationClientDataConversationConfigOverrideTurnSoftTimeoutConfigRequest,
  conversationInitiationClientDataConversationConfigOverrideTurnSoftTimeoutConfigResponse,
} from '../../api/types/ConversationInitiationClientDataConversationConfigOverrideTurnSoftTimeoutConfig';

export const ConversationInitiationClientDataConversationConfigOverrideTurnSoftTimeoutConfig: core.serialization.Schema<
  ConversationInitiationClientDataConversationConfigOverrideTurnSoftTimeoutConfig.Raw,
  ElevenLabs.ConversationInitiationClientDataConversationConfigOverrideTurnSoftTimeoutConfig
> = conversationInitiationClientDataConversationConfigOverrideTurnSoftTimeoutConfigResponse;

export declare namespace ConversationInitiationClientDataConversationConfigOverrideTurnSoftTimeoutConfig {
  export interface Raw {
    message?: string | null;
    additional_soft_timeout_messages?: string[] | null;
  }
}
