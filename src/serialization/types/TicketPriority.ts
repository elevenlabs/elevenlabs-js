import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { ticketPriority } from '../../api/types/TicketPriority';

export const TicketPriority: core.serialization.Schema<
  TicketPriority.Raw,
  ElevenLabs.TicketPriority
> = ticketPriority;

export declare namespace TicketPriority {
  export type Raw = 'low' | 'medium' | 'high' | 'urgent';
}
