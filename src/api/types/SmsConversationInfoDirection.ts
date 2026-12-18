import * as core from '../../core';

export const SmsConversationInfoDirection = {
  Inbound: 'inbound',
  Outbound: 'outbound',
} as const;

export type SmsConversationInfoDirection =
  (typeof SmsConversationInfoDirection)[keyof typeof SmsConversationInfoDirection];

export const smsConversationInfoDirection: core.serialization.Schema<
  any,
  SmsConversationInfoDirection
> = core.serialization.enum_(['inbound', 'outbound']);
