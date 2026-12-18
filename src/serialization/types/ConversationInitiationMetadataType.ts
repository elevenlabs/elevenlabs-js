import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { conversationInitiationMetadataType } from '../../api/types/ConversationInitiationMetadataType';

export const ConversationInitiationMetadataType: core.serialization.Schema<
  ConversationInitiationMetadataType.Raw,
  ElevenLabs.ConversationInitiationMetadataType
> = conversationInitiationMetadataType;

export declare namespace ConversationInitiationMetadataType {
  export type Raw = 'conversation_initiation_metadata';
}
