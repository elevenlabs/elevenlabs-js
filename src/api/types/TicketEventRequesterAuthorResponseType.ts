import * as core from '../../core';

export const TicketEventRequesterAuthorResponseType = {
  Requester: 'requester',
} as const;

export type TicketEventRequesterAuthorResponseType =
  (typeof TicketEventRequesterAuthorResponseType)[keyof typeof TicketEventRequesterAuthorResponseType];

export const ticketEventRequesterAuthorResponseType: core.serialization.Schema<
  any,
  TicketEventRequesterAuthorResponseType
> = core.serialization.stringLiteral('requester');
