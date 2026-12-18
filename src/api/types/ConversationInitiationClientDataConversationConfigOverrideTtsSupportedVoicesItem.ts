import * as core from '../../core';
import {
  ConversationInitiationClientDataConversationConfigOverrideTtsSupportedVoicesItemModelFamily,
  conversationInitiationClientDataConversationConfigOverrideTtsSupportedVoicesItemModelFamily,
} from './ConversationInitiationClientDataConversationConfigOverrideTtsSupportedVoicesItemModelFamily';
import {
  ConversationInitiationClientDataConversationConfigOverrideTtsSupportedVoicesItemOptimizeStreamingLatency,
  conversationInitiationClientDataConversationConfigOverrideTtsSupportedVoicesItemOptimizeStreamingLatency,
} from './ConversationInitiationClientDataConversationConfigOverrideTtsSupportedVoicesItemOptimizeStreamingLatency';

export interface ConversationInitiationClientDataConversationConfigOverrideTtsSupportedVoicesItem {
  label: string;
  voiceId: string;
  description?: string;
  language?: string;
  modelFamily?: ConversationInitiationClientDataConversationConfigOverrideTtsSupportedVoicesItemModelFamily;
  optimizeStreamingLatency?: ConversationInitiationClientDataConversationConfigOverrideTtsSupportedVoicesItemOptimizeStreamingLatency;
  stability?: number;
  speed?: number;
  similarityBoost?: number;
  cloneStrength?: number;
  gainDb?: number;
}
/**
 * zurg schema for the ConversationInitiationClientDataConversationConfigOverrideTtsSupportedVoicesItem model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const conversationInitiationClientDataConversationConfigOverrideTtsSupportedVoicesItem: core.serialization.Schema<
  any,
  ConversationInitiationClientDataConversationConfigOverrideTtsSupportedVoicesItem
> = core.serialization.object({
  label: core.serialization.string(),
  voiceId: core.serialization.property('voice_id', core.serialization.string()),
  description: core.serialization.string().optional(),
  language: core.serialization.string().optional(),
  modelFamily: core.serialization.property(
    'model_family',
    core.serialization
      .lazy(
        () =>
          conversationInitiationClientDataConversationConfigOverrideTtsSupportedVoicesItemModelFamily,
      )
      .optional(),
  ),
  optimizeStreamingLatency: core.serialization.property(
    'optimize_streaming_latency',
    core.serialization
      .lazy(
        () =>
          conversationInitiationClientDataConversationConfigOverrideTtsSupportedVoicesItemOptimizeStreamingLatency,
      )
      .optional(),
  ),
  stability: core.serialization.number().optional(),
  speed: core.serialization.number().optional(),
  similarityBoost: core.serialization.property(
    'similarity_boost',
    core.serialization.number().optional(),
  ),
  cloneStrength: core.serialization.property(
    'clone_strength',
    core.serialization.number().optional(),
  ),
  gainDb: core.serialization.property('gain_db', core.serialization.number().optional()),
});
export const conversationInitiationClientDataConversationConfigOverrideTtsSupportedVoicesItemResponse =
  conversationInitiationClientDataConversationConfigOverrideTtsSupportedVoicesItem;
export const conversationInitiationClientDataConversationConfigOverrideTtsSupportedVoicesItemRequest =
  conversationInitiationClientDataConversationConfigOverrideTtsSupportedVoicesItem;
