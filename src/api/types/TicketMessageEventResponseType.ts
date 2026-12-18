import * as core from '../../core';

export const TicketMessageEventResponseType = {
  Message: 'message',
} as const;

export type TicketMessageEventResponseType =
  (typeof TicketMessageEventResponseType)[keyof typeof TicketMessageEventResponseType];

export const ticketMessageEventResponseType: core.serialization.Schema<
  any,
  TicketMessageEventResponseType
> = core.serialization.stringLiteral('message');
