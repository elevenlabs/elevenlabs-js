import * as core from '../../core';

export const TicketCreatedEventResponseType = {
  TicketCreated: 'ticket_created',
} as const;

export type TicketCreatedEventResponseType =
  (typeof TicketCreatedEventResponseType)[keyof typeof TicketCreatedEventResponseType];

export const ticketCreatedEventResponseType: core.serialization.Schema<
  any,
  TicketCreatedEventResponseType
> = core.serialization.stringLiteral('ticket_created');
