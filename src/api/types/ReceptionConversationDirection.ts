import * as core from '../../core';

export const ReceptionConversationDirection = {
  Inbound: 'inbound',
  Outbound: 'outbound',
} as const;

export type ReceptionConversationDirection =
  (typeof ReceptionConversationDirection)[keyof typeof ReceptionConversationDirection];

export const receptionConversationDirection: core.serialization.Schema<
  any,
  ReceptionConversationDirection
> = core.serialization.enum_(['inbound', 'outbound']);
