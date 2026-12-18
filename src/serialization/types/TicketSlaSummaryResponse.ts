import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  ticketSlaSummaryResponseRequest,
  ticketSlaSummaryResponseResponse,
} from '../../api/types/TicketSlaSummaryResponse';
import type { SlaMetric } from './SlaMetric';

export const TicketSlaSummaryResponse: core.serialization.Schema<
  TicketSlaSummaryResponse.Raw,
  ElevenLabs.TicketSlaSummaryResponse
> = ticketSlaSummaryResponseResponse;

export declare namespace TicketSlaSummaryResponse {
  export interface Raw {
    metric: SlaMetric.Raw;
    duration_secs: number;
    started_at_unix_secs: number;
    due_at_unix_secs: number;
  }
}
