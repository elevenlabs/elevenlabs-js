import * as core from '../../core';
import { SlaMetric, slaMetric } from './SlaMetric';

export interface TicketSlaSummaryResponse {
  metric: SlaMetric;
  durationSecs: number;
  startedAtUnixSecs: number;
  dueAtUnixSecs: number;
}
/**
 * zurg schema for the TicketSlaSummaryResponse model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const ticketSlaSummaryResponse: core.serialization.Schema<any, TicketSlaSummaryResponse> =
  core.serialization.object({
    metric: core.serialization.lazy(() => slaMetric),
    durationSecs: core.serialization.property('duration_secs', core.serialization.number()),
    startedAtUnixSecs: core.serialization.property(
      'started_at_unix_secs',
      core.serialization.number(),
    ),
    dueAtUnixSecs: core.serialization.property('due_at_unix_secs', core.serialization.number()),
  });
export const ticketSlaSummaryResponseResponse = ticketSlaSummaryResponse;
export const ticketSlaSummaryResponseRequest = ticketSlaSummaryResponse;
