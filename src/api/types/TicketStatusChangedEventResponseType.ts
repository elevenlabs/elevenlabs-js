import * as core from '../../core';

export const TicketStatusChangedEventResponseType = {
  StatusChanged: 'status_changed',
} as const;

export type TicketStatusChangedEventResponseType =
  (typeof TicketStatusChangedEventResponseType)[keyof typeof TicketStatusChangedEventResponseType];

export const ticketStatusChangedEventResponseType: core.serialization.Schema<
  any,
  TicketStatusChangedEventResponseType
> = core.serialization.stringLiteral('status_changed');
