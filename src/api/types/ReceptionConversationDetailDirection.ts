import * as core from '../../core';

export const ReceptionConversationDetailDirection = {
  Inbound: 'inbound',
  Outbound: 'outbound',
} as const;

export type ReceptionConversationDetailDirection =
  (typeof ReceptionConversationDetailDirection)[keyof typeof ReceptionConversationDetailDirection];

export const receptionConversationDetailDirection: core.serialization.Schema<
  any,
  ReceptionConversationDetailDirection
> = core.serialization.enum_(['inbound', 'outbound']);
