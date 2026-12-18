import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { ticketSlaStatus } from '../../api/types/TicketSlaStatus';

export const TicketSlaStatus: core.serialization.Schema<
  TicketSlaStatus.Raw,
  ElevenLabs.TicketSlaStatus
> = ticketSlaStatus;

export declare namespace TicketSlaStatus {
  export type Raw = 'overdue' | 'on_track';
}
