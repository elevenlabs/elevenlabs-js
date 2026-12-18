import * as core from '../../core';

export const TicketDeletedEventResponseType = {
  TicketDeleted: 'ticket_deleted',
} as const;

export type TicketDeletedEventResponseType =
  (typeof TicketDeletedEventResponseType)[keyof typeof TicketDeletedEventResponseType];

export const ticketDeletedEventResponseType: core.serialization.Schema<
  any,
  TicketDeletedEventResponseType
> = core.serialization.stringLiteral('ticket_deleted');
