import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  conversationInitiationMetadataRequest,
  conversationInitiationMetadataResponse,
} from '../../api/types/ConversationInitiationMetadata';
import type { ConversationInitiationMetadataConversationInitiationMetadataEvent } from './ConversationInitiationMetadataConversationInitiationMetadataEvent';
import type { ConversationInitiationMetadataType } from './ConversationInitiationMetadataType';

export const ConversationInitiationMetadata: core.serialization.Schema<
  ConversationInitiationMetadata.Raw,
  ElevenLabs.ConversationInitiationMetadata
> = conversationInitiationMetadataResponse;

export declare namespace ConversationInitiationMetadata {
  export interface Raw {
    conversation_initiation_metadata_event: ConversationInitiationMetadataConversationInitiationMetadataEvent.Raw;
    type?: ConversationInitiationMetadataType.Raw | null;
  }
}
