import * as core from '../../core';

export const TicketDeadlineStatus = {
  Overdue: 'overdue',
  OnTrack: 'on_track',
} as const;

export type TicketDeadlineStatus = (typeof TicketDeadlineStatus)[keyof typeof TicketDeadlineStatus];

export const ticketDeadlineStatus: core.serialization.Schema<any, TicketDeadlineStatus> =
  core.serialization.enum_(['overdue', 'on_track']);
