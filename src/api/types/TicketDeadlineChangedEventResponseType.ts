import * as core from '../../core';

export const TicketDeadlineChangedEventResponseType = {
  DeadlineChanged: 'deadline_changed',
} as const;

export type TicketDeadlineChangedEventResponseType =
  (typeof TicketDeadlineChangedEventResponseType)[keyof typeof TicketDeadlineChangedEventResponseType];

export const ticketDeadlineChangedEventResponseType: core.serialization.Schema<
  any,
  TicketDeadlineChangedEventResponseType
> = core.serialization.stringLiteral('deadline_changed');
