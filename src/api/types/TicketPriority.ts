import * as core from '../../core';

export const TicketPriority = {
  Low: 'low',
  Medium: 'medium',
  High: 'high',
  Urgent: 'urgent',
} as const;

export type TicketPriority = (typeof TicketPriority)[keyof typeof TicketPriority];

export const ticketPriority: core.serialization.Schema<any, TicketPriority> =
  core.serialization.enum_(['low', 'medium', 'high', 'urgent']);
