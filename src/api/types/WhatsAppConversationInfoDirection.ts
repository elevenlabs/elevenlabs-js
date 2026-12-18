import * as core from '../../core';

export const WhatsAppConversationInfoDirection = {
  Inbound: 'inbound',
  Outbound: 'outbound',
  Unknown: 'unknown',
} as const;

export type WhatsAppConversationInfoDirection =
  (typeof WhatsAppConversationInfoDirection)[keyof typeof WhatsAppConversationInfoDirection];

export const whatsAppConversationInfoDirection: core.serialization.Schema<
  any,
  WhatsAppConversationInfoDirection
> = core.serialization.enum_(['inbound', 'outbound', 'unknown']);
