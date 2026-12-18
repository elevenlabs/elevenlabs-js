import * as core from '../../core';
import {
  ConversationInitiationMetadataConversationInitiationMetadataEvent,
  conversationInitiationMetadataConversationInitiationMetadataEvent,
} from './ConversationInitiationMetadataConversationInitiationMetadataEvent';
import {
  ConversationInitiationMetadataType,
  conversationInitiationMetadataType,
} from './ConversationInitiationMetadataType';

export interface ConversationInitiationMetadata {
  conversationInitiationMetadataEvent: ConversationInitiationMetadataConversationInitiationMetadataEvent;
  type?: ConversationInitiationMetadataType;
}
/**
 * zurg schema for the ConversationInitiationMetadata model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const conversationInitiationMetadata: core.serialization.Schema<
  any,
  ConversationInitiationMetadata
> = core.serialization.object({
  conversationInitiationMetadataEvent: core.serialization.property(
    'conversation_initiation_metadata_event',
    core.serialization.lazy(
      () => conversationInitiationMetadataConversationInitiationMetadataEvent,
    ),
  ),
  type: core.serialization.lazy(() => conversationInitiationMetadataType).optional(),
});
export const conversationInitiationMetadataResponse = conversationInitiationMetadata;
export const conversationInitiationMetadataRequest = conversationInitiationMetadata;
