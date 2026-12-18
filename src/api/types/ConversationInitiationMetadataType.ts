import * as core from '../../core';

export const ConversationInitiationMetadataType = {
  ConversationInitiationMetadata: 'conversation_initiation_metadata',
} as const;

export type ConversationInitiationMetadataType =
  (typeof ConversationInitiationMetadataType)[keyof typeof ConversationInitiationMetadataType];

export const conversationInitiationMetadataType: core.serialization.Schema<
  any,
  ConversationInitiationMetadataType
> = core.serialization.stringLiteral('conversation_initiation_metadata');
