import * as core from '../../core';

export const TicketStatus = {
  Open: 'open',
  Pending: 'pending',
  Waiting: 'waiting',
  Resolved: 'resolved',
} as const;

export type TicketStatus = (typeof TicketStatus)[keyof typeof TicketStatus];

export const ticketStatus: core.serialization.Schema<any, TicketStatus> = core.serialization.enum_([
  'open',
  'pending',
  'waiting',
  'resolved',
]);
