import * as core from '../../core';

export const TicketSlaStatus = {
  Overdue: 'overdue',
  OnTrack: 'on_track',
} as const;

export type TicketSlaStatus = (typeof TicketSlaStatus)[keyof typeof TicketSlaStatus];

export const ticketSlaStatus: core.serialization.Schema<any, TicketSlaStatus> =
  core.serialization.enum_(['overdue', 'on_track']);
