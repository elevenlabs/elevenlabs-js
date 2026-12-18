import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  conversationInitiationClientDataConversationConfigOverrideTtsSupportedVoicesItemRequest,
  conversationInitiationClientDataConversationConfigOverrideTtsSupportedVoicesItemResponse,
} from '../../api/types/ConversationInitiationClientDataConversationConfigOverrideTtsSupportedVoicesItem';
import type { ConversationInitiationClientDataConversationConfigOverrideTtsSupportedVoicesItemModelFamily } from './ConversationInitiationClientDataConversationConfigOverrideTtsSupportedVoicesItemModelFamily';
import type { ConversationInitiationClientDataConversationConfigOverrideTtsSupportedVoicesItemOptimizeStreamingLatency } from './ConversationInitiationClientDataConversationConfigOverrideTtsSupportedVoicesItemOptimizeStreamingLatency';

export const ConversationInitiationClientDataConversationConfigOverrideTtsSupportedVoicesItem: core.serialization.Schema<
  ConversationInitiationClientDataConversationConfigOverrideTtsSupportedVoicesItem.Raw,
  ElevenLabs.ConversationInitiationClientDataConversationConfigOverrideTtsSupportedVoicesItem
> = conversationInitiationClientDataConversationConfigOverrideTtsSupportedVoicesItemResponse;

export declare namespace ConversationInitiationClientDataConversationConfigOverrideTtsSupportedVoicesItem {
  export interface Raw {
    label: string;
    voice_id: string;
    description?: string | null;
    language?: string | null;
    model_family?: ConversationInitiationClientDataConversationConfigOverrideTtsSupportedVoicesItemModelFamily.Raw | null;
    optimize_streaming_latency?: ConversationInitiationClientDataConversationConfigOverrideTtsSupportedVoicesItemOptimizeStreamingLatency.Raw | null;
    stability?: number | null;
    speed?: number | null;
    similarity_boost?: number | null;
    clone_strength?: number | null;
    gain_db?: number | null;
  }
}
