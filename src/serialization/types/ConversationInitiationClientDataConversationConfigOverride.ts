import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  conversationInitiationClientDataConversationConfigOverrideRequest,
  conversationInitiationClientDataConversationConfigOverrideResponse,
} from '../../api/types/ConversationInitiationClientDataConversationConfigOverride';
import type { ConversationInitiationClientDataConversationConfigOverrideAgent } from './ConversationInitiationClientDataConversationConfigOverrideAgent';
import type { ConversationInitiationClientDataConversationConfigOverrideAsr } from './ConversationInitiationClientDataConversationConfigOverrideAsr';
import type { ConversationInitiationClientDataConversationConfigOverrideConversation } from './ConversationInitiationClientDataConversationConfigOverrideConversation';
import type { ConversationInitiationClientDataConversationConfigOverrideTts } from './ConversationInitiationClientDataConversationConfigOverrideTts';
import type { ConversationInitiationClientDataConversationConfigOverrideTurn } from './ConversationInitiationClientDataConversationConfigOverrideTurn';

export const ConversationInitiationClientDataConversationConfigOverride: core.serialization.Schema<
  ConversationInitiationClientDataConversationConfigOverride.Raw,
  ElevenLabs.ConversationInitiationClientDataConversationConfigOverride
> = conversationInitiationClientDataConversationConfigOverrideResponse;

export declare namespace ConversationInitiationClientDataConversationConfigOverride {
  export interface Raw {
    asr?: ConversationInitiationClientDataConversationConfigOverrideAsr.Raw | null;
    turn?: ConversationInitiationClientDataConversationConfigOverrideTurn.Raw | null;
    tts?: ConversationInitiationClientDataConversationConfigOverrideTts.Raw | null;
    conversation?: ConversationInitiationClientDataConversationConfigOverrideConversation.Raw | null;
    agent?: ConversationInitiationClientDataConversationConfigOverrideAgent.Raw | null;
  }
}
