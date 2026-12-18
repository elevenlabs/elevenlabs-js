import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { conversationInitiationClientDataConversationConfigOverrideTtsModelId } from '../../api/types/ConversationInitiationClientDataConversationConfigOverrideTtsModelId';

export const ConversationInitiationClientDataConversationConfigOverrideTtsModelId: core.serialization.Schema<
  ConversationInitiationClientDataConversationConfigOverrideTtsModelId.Raw,
  ElevenLabs.ConversationInitiationClientDataConversationConfigOverrideTtsModelId
> = conversationInitiationClientDataConversationConfigOverrideTtsModelId;

export declare namespace ConversationInitiationClientDataConversationConfigOverrideTtsModelId {
  export type Raw =
    | 'eleven_turbo_v2'
    | 'eleven_turbo_v2_5'
    | 'eleven_flash_v2'
    | 'eleven_flash_v2_5'
    | 'eleven_multilingual_v2'
    | 'eleven_v3_conversational'
    | 'eleven_v4'
    | 'eleven_v4_turbo';
}
