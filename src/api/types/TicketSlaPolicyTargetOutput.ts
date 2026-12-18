import * as core from '../../core';
import { SlaMetric, slaMetric } from './SlaMetric';
import { TicketPriority, ticketPriority } from './TicketPriority';

export interface TicketSlaPolicyTargetOutput {
  metric: SlaMetric;
  priority?: TicketPriority;
  durationSecs: number;
}
/**
 * zurg schema for the TicketSlaPolicyTargetOutput model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const ticketSlaPolicyTargetOutput: core.serialization.Schema<
  any,
  TicketSlaPolicyTargetOutput
> = core.serialization.object({
  metric: core.serialization.lazy(() => slaMetric),
  priority: core.serialization.lazy(() => ticketPriority).optional(),
  durationSecs: core.serialization.property('duration_secs', core.serialization.number()),
});
export const ticketSlaPolicyTargetOutputResponse = ticketSlaPolicyTargetOutput;
export const ticketSlaPolicyTargetOutputRequest = ticketSlaPolicyTargetOutput;
