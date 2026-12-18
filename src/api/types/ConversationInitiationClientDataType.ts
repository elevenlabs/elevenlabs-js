import * as core from '../../core';

export const ConversationInitiationClientDataType = {
  ConversationInitiationClientData: 'conversation_initiation_client_data',
} as const;

export type ConversationInitiationClientDataType =
  (typeof ConversationInitiationClientDataType)[keyof typeof ConversationInitiationClientDataType];

export const conversationInitiationClientDataType: core.serialization.Schema<
  any,
  ConversationInitiationClientDataType
> = core.serialization.stringLiteral('conversation_initiation_client_data');
