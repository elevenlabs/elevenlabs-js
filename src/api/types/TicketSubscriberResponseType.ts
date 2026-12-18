import * as core from '../../core';

export const TicketSubscriberResponseType = {
  HumanAgent: 'human_agent',
} as const;

export type TicketSubscriberResponseType =
  (typeof TicketSubscriberResponseType)[keyof typeof TicketSubscriberResponseType];

export const ticketSubscriberResponseType: core.serialization.Schema<
  any,
  TicketSubscriberResponseType
> = core.serialization.stringLiteral('human_agent');
