import * as core from '../../core';

export const TicketArchivedEventResponseType = {
  TicketArchived: 'ticket_archived',
} as const;

export type TicketArchivedEventResponseType =
  (typeof TicketArchivedEventResponseType)[keyof typeof TicketArchivedEventResponseType];

export const ticketArchivedEventResponseType: core.serialization.Schema<
  any,
  TicketArchivedEventResponseType
> = core.serialization.stringLiteral('ticket_archived');
