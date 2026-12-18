import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { ticketSortBy } from '../../api/types/TicketSortBy';

export const TicketSortBy: core.serialization.Schema<TicketSortBy.Raw, ElevenLabs.TicketSortBy> =
  ticketSortBy;

export declare namespace TicketSortBy {
  export type Raw = 'updated_at';
}
