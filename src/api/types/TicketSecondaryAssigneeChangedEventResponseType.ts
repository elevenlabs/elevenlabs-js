import * as core from '../../core';

export const TicketSecondaryAssigneeChangedEventResponseType = {
  SecondaryAssigneeChanged: 'secondary_assignee_changed',
} as const;

export type TicketSecondaryAssigneeChangedEventResponseType =
  (typeof TicketSecondaryAssigneeChangedEventResponseType)[keyof typeof TicketSecondaryAssigneeChangedEventResponseType];

export const ticketSecondaryAssigneeChangedEventResponseType: core.serialization.Schema<
  any,
  TicketSecondaryAssigneeChangedEventResponseType
> = core.serialization.stringLiteral('secondary_assignee_changed');
