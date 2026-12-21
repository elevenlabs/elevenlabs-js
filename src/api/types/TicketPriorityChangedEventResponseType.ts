import * as core from '../../core';

export const TicketPriorityChangedEventResponseType = {
  PriorityChanged: 'priority_changed',
} as const;

export type TicketPriorityChangedEventResponseType =
  (typeof TicketPriorityChangedEventResponseType)[keyof typeof TicketPriorityChangedEventResponseType];

export const ticketPriorityChangedEventResponseType: core.serialization.Schema<
  any,
  TicketPriorityChangedEventResponseType
> = core.serialization.stringLiteral('priority_changed');
