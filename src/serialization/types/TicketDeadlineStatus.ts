import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { ticketDeadlineStatus } from '../../api/types/TicketDeadlineStatus';

export const TicketDeadlineStatus: core.serialization.Schema<
  TicketDeadlineStatus.Raw,
  ElevenLabs.TicketDeadlineStatus
> = ticketDeadlineStatus;

export declare namespace TicketDeadlineStatus {
  export type Raw = 'overdue' | 'on_track';
}
