import * as core from '../../core';

export const TicketAssigneeChangedEventResponseType = {
  AssigneeChanged: 'assignee_changed',
} as const;

export type TicketAssigneeChangedEventResponseType =
  (typeof TicketAssigneeChangedEventResponseType)[keyof typeof TicketAssigneeChangedEventResponseType];

export const ticketAssigneeChangedEventResponseType: core.serialization.Schema<
  any,
  TicketAssigneeChangedEventResponseType
> = core.serialization.stringLiteral('assignee_changed');
