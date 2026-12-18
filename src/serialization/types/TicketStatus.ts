import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { ticketStatus } from '../../api/types/TicketStatus';

export const TicketStatus: core.serialization.Schema<TicketStatus.Raw, ElevenLabs.TicketStatus> =
  ticketStatus;

export declare namespace TicketStatus {
  export type Raw = 'open' | 'pending' | 'waiting' | 'resolved';
}
