import * as core from '../../core';

export const TicketSubscribersChangedEventResponseType = {
  SubscribersChanged: 'subscribers_changed',
} as const;

export type TicketSubscribersChangedEventResponseType =
  (typeof TicketSubscribersChangedEventResponseType)[keyof typeof TicketSubscribersChangedEventResponseType];

export const ticketSubscribersChangedEventResponseType: core.serialization.Schema<
  any,
  TicketSubscribersChangedEventResponseType
> = core.serialization.stringLiteral('subscribers_changed');
