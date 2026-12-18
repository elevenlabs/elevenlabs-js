import * as core from '../../core';

export const TicketSubscriberRequestType = {
  HumanAgent: 'human_agent',
} as const;

export type TicketSubscriberRequestType =
  (typeof TicketSubscriberRequestType)[keyof typeof TicketSubscriberRequestType];

export const ticketSubscriberRequestType: core.serialization.Schema<
  any,
  TicketSubscriberRequestType
> = core.serialization.stringLiteral('human_agent');
