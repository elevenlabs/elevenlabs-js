import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { ticketEventVisibility } from '../../api/types/TicketEventVisibility';

export const TicketEventVisibility: core.serialization.Schema<
  TicketEventVisibility.Raw,
  ElevenLabs.TicketEventVisibility
> = ticketEventVisibility;

export declare namespace TicketEventVisibility {
  export type Raw = 'public' | 'internal';
}
