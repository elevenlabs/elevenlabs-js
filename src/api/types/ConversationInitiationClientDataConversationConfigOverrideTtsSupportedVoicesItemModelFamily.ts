import * as core from '../../core';

export const ConversationInitiationClientDataConversationConfigOverrideTtsSupportedVoicesItemModelFamily =
  {
    Turbo: 'turbo',
    Flash: 'flash',
    Multilingual: 'multilingual',
    V3Conversational: 'v3_conversational',
    V4: 'v4',
    V4Turbo: 'v4_turbo',
  } as const;

export type ConversationInitiationClientDataConversationConfigOverrideTtsSupportedVoicesItemModelFamily =
  (typeof ConversationInitiationClientDataConversationConfigOverrideTtsSupportedVoicesItemModelFamily)[keyof typeof ConversationInitiationClientDataConversationConfigOverrideTtsSupportedVoicesItemModelFamily];

export const conversationInitiationClientDataConversationConfigOverrideTtsSupportedVoicesItemModelFamily: core.serialization.Schema<
  any,
  ConversationInitiationClientDataConversationConfigOverrideTtsSupportedVoicesItemModelFamily
> = core.serialization.enum_([
  'turbo',
  'flash',
  'multilingual',
  'v3_conversational',
  'v4',
  'v4_turbo',
]);
